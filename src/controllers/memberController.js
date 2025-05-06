const express = require("express");
const router = express.Router();

const { postgresql, mailtrap } = require("../utils/config");
const validateFields = require("../utils/functions");
const { checkAuth } = require("../middlewares/authMiddleware");
const { commonError, commonCode } = require("../utils/errors");

const generateMemberId = async (res) => {
 try {
  const year = new Date().getFullYear();
  const prefix = `MSC-A${year}`;
  const result = await postgresql.query(
   `SELECT member_id FROM members WHERE member_id LIKE $1 ORDER BY member_id DESC LIMIT 1`,
   [`${prefix}%`]
  );
  let newIdNumber =
   result.rows.length > 0
    ? parseInt(result.rows[0].member_id.slice(-3)) + 1
    : 1;
  return `${prefix}${String(newIdNumber).padStart(3, "0")}`;
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR_ID" } });
 }
};

const isEmailRegistered = async (email) => {
 const result = await postgresql.query(
  `SELECT 1 FROM members WHERE email = $1`,
  [email]
 );
 return result.rows.length > 0;
};

const insertNewMember = async (memberDetails, res) => {
 const {
  member_id,
  email,
  first_name,
  last_name,
  phone,
  sex,
  education_institution,
  major,
  payment_reference_code,

  created_at,
  member_type,
 } = memberDetails;
 const query = `
      INSERT INTO members (member_id, email, first_name, last_name, phone, sex, education_institution, major, payment_reference_code${
       created_at && member_type ? ", created_at, member_type" : ""})
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9${created_at && member_type ? ", $10, $11" : ""})`;

 try {
  await postgresql.query(query, [
   member_id,
   email,
   first_name,
   last_name,
   phone,
   sex,
   education_institution,
   major,
   payment_reference_code,
    ...(created_at && member_type ? [created_at, member_type] : []),
  ]);
  return res
   .status(201)
   .json({ data: { message: "Registration successful!" } });
 } catch (error) {
  console.log(error);
  
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR_DB" } });
 }
};

const sendWelcomeEmail = async (email, member_id, last_name) => {
 const mailOptions = {
  from: "Millat Science Club <no-reply@mscbd.org>",
  to: email,
  subject: "Welcome to Millat Science Club (MSC)!",
  html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; padding: 20px;">
        <div style="max-width: 600px; margin: auto; background: #f9f9f9; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);">
          <div style="text-align: center;">
            <img src="https://mscbd.org/msc.png" alt="MSC Logo" style="max-width: 85px; margin-bottom: 10px;">
            <h2 style="color: #2c3e50;">Welcome to Millat Science Club!</h2>
          </div>
          <p>Dear ${last_name},</p>
          <p>We are thrilled to welcome you to the <strong>Millat Science Club (MSC)</strong>! As a valued member, you are now part of a vibrant community of science enthusiasts.</p>

          <div style="text-align: center; margin: 20px 0;">
            <p style="font-size: 17px; font-weight: bold; color: #555;">Your Unique Member ID:</p>
            <p style="font-size: 20px; margin: 0; margin-bottom: 5px; font-weight: bold; color: #d35400; background: #ffefd5; padding: 15px; border-radius: 8px; display: inline-block; letter-spacing: 2px;">
              ${member_id}
            </p>
          </div>

          <p>Please keep this ID safe, as you'll need it for future references and club activities.</p>
          <p>Don't reply to this email. For support, contact at <a href="mailto:contact@mscbd.org" style="color: #3498db;">contact@mscbd.org</a>.</p>

          <div style="text-align: center; margin-top: 20px;">
            <a href="https://mscbd.org" style="background: #3498db; color: #fff; text-decoration: none; padding: 6px 12px; border-radius: 5px; font-size: 16px; font-weight: bold; display: inline-block;">Visit MSC Website</a>
          </div>

          <p style="margin-top: 20px; font-size: 14px; color: #777; text-align: center;">
            Regards,<br>
            <strong>Millat Science Club Team</strong><br>
            <a href="https://mscbd.org" style="color: #3498db;">https://mscbd.org</a><br>
          </p>
        </div>
      </div>
    `,
 };
 return mailtrap.sendMail(mailOptions);
};

/** MAIN */

const registerMember = async (req, res) => {
 const {
  email,
  first_name,
  last_name,
  phone,
  sex,
  education_institution,
  major,
  payment_reference_code,
 } = req.body;

 const { isValid, missingField } = validateFields({
  email,
  first_name,
  last_name,
  phone,
  education_institution,
  major,
  payment_reference_code,
 });

 if (!isValid) {
  return res
   .status(400)
   .json({ error: { message: `${missingField} is required.`, code: "ERROR" } });
 }

 const emailRegistered = await isEmailRegistered(email);
 if (emailRegistered) {
  return res.status(400).json({
   error: { message: "This email is already registered.", code: "ERROR" },
  });
 } else {
  const member_id = await generateMemberId(res);

  try {
   await sendWelcomeEmail(email, member_id, last_name);
  } catch (mailError) {
   return res.status(commonCode).json({
    error: {
     message: commonError,
     code: "ERROR_MAIL",
     error: mailError.message,
    },
   });
  }

  return await insertNewMember(
   {
    member_id,
    email,
    first_name,
    last_name,
    phone,
    sex,
    education_institution,
    major,
    payment_reference_code,
   },
   res
  );
 }
};

const getMemberList = async (req, res) => {
 try {
  const members = await postgresql.query(`SELECT * FROM members`);
  return res.status(200).json({ data: members.rows });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

const deleteMembers = async (req, res) => {
 const { id: id_array } = req.body;
 try {
  if (!Array.isArray(id_array) || id_array.length === 0) {
   console.log(req.body);

   return res.status(400).json({
    error: {
     message: "No input provided!",
     code: "ERROR",
    },
   });
  }
  await postgresql.query("DELETE FROM members WHERE member_id = ANY($1)", [
   id_array,
  ]);
  return res
   .status(200)
   .json({ data: { message: "Members deleted successfully" } });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

const getMemberInfo = async (req, res) => {
 const { memberId } = req.params;
 try {
  const result = await postgresql.query(
   "SELECT * FROM members WHERE member_id = $1",
   [memberId]
  );
  if (result.rows.length === 0) {
   return res.status(404).json({
    error: { message: "Member not found", code: "ERROR" },
   });
  }
  return res.status(200).json({ data: result.rows[0] });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

const getMemberRoles = async (req, res) => {
 try {
  const result = await postgresql.query("SELECT * FROM member_roles");
  if (result.rows.length === 0) {
   return res.status(404).json({
    error: { message: "No roles found", code: "ERROR" },
   });
  }
  return res.status(200).json({ data: result.rows });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

const addNewRole = async (req, res) => {
 const { name, description } = req.body;
 if (!name) {
  return res.status(400).json({
   error: { message: "Role name is required", code: "ERROR" },
  });
 }
 try {
  const result = await postgresql.query(
   "INSERT INTO member_roles (name, description) VALUES ($1, $2)",
   [name, description]
  );
  return res.status(201).json({ data: { message: "Role added successfully" } });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

const deleteMembersRole = async (req, res) => {
 const { name } = req.params;
 try {
  const result = await postgresql.query(
   "DELETE FROM member_roles WHERE name = $1",
   [name]
  );
  if (result.rows.length === 0) {
   return res.status(404).json({
    error: { message: "Role not found", code: "ERROR" },
   });
  }
  return res
   .status(200)
   .json({ data: { message: "Role deleted successfully" } });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

const changeMemberRole = async (req, res) => {
 const { memberId } = req.params;
 const { member_type } = req.body;
 if (!member_type) {
  return res.status(400).json({
   error: { message: "Member_type is required", code: "ERROR" },
  });
 }
 try {
  const memberCheck = await postgresql.query(
   "SELECT * FROM members WHERE member_id = $1",
   [memberId]
  );
  if (memberCheck.rows.length === 0) {
   return res.status(404).json({
    error: { message: "Member not found", code: "ERROR" },
   });
  }

  const result = await postgresql.query(
   "UPDATE members SET member_type = $1 WHERE member_id = $2",
   [member_type, memberId]
  );
  return res
   .status(200)
   .json({ data: { message: "Member role updated successfully" } });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

const addMemberManually = async (req, res) => {
 const {
  email,
  first_name,
  last_name,
  phone,
  sex,
  education_institution,
  major,
  payment_reference_code,

  member_type,
  member_id,
  entry_year,
 } = req.body;

 const { isValid, missingField } = validateFields({
  first_name,
  last_name,
  phone,
  education_institution,
  major,
  sex,
 });

 if (!isValid) {
  return res
   .status(400)
   .json({ error: { message: `${missingField} is required.`, code: "ERROR" } });
 }

 const memId = member_id || (await generateMemberId(res));

 function formatCustomDate(entryYear) {
  const now = new Date();

  const month = now.getMonth() + 1;
  const day = now.getDate();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const ampm = hours >= 12 ? "PM" : "AM";
  const formattedHours = hours % 12 || 12;

  const pad = (n) => n.toString().padStart(2, "0");

  return `${month}/${day}/${entryYear}, ${pad(formattedHours)}:${pad(
   minutes
  )}:${pad(seconds)} ${ampm}`;
 }

 return await insertNewMember(
  {
   member_id: memId,
   email: email || "None",
   first_name,
   last_name,
   phone,
   sex,
   education_institution,
   major,
   payment_reference_code,
   created_at: entry_year ? formatCustomDate(entry_year) : new Date(),
   member_type: member_type,
  },
  res
 );
};

/* ROUTES */

router.post("/register", registerMember);
router.get("/list", checkAuth, getMemberList);
router.post("/delete/list", checkAuth, deleteMembers);
router.get("/id/:memberId", checkAuth, getMemberInfo);

router.get("/roles", checkAuth, getMemberRoles);
router.post("/roles/add", checkAuth, addNewRole);
router.delete("/roles/:name", checkAuth, deleteMembersRole);
router.post("/change-role/:memberId", checkAuth, changeMemberRole);

router.post("/add", checkAuth, addMemberManually);

module.exports = router;
