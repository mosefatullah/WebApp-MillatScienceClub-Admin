const express = require("express");
const router = express.Router();
const { postgresql, mailtrap } = require("../utils/config");
const validateFields = require("../utils/valid");
const { checkRole } = require("../middlewares/authMiddleware");

const generateMemberId = async () => {
  const year = new Date().getFullYear();
  const prefix = `MSC-A${year}`;

  const result = await postgresql.query(
    `SELECT member_id FROM members WHERE member_id LIKE $1 ORDER BY member_id DESC LIMIT 1`,
    [`${prefix}%`]
  );

  let newIdNumber = 1;
  if (result.rows.length > 0) {
    const lastId = result.rows[0].member_id;
    const lastNumber = parseInt(lastId.slice(-3));
    newIdNumber = lastNumber + 1;
  }

  return `${prefix}${String(newIdNumber).padStart(3, "0")}`;
};

const registerMember = async (req, res) => {
  try {
    const {
      email,
      first_name,
      last_name,
      phone,
      gender,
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
      return res.status(400).json({ message: `${missingField} is required.` });
    }

    const existingMember = await postgresql.query(
      `SELECT * FROM members WHERE email = $1`,
      [email]
    );

    if (existingMember.rows.length > 0) {
      return res
        .status(400)
        .json({ message: "This email is already registered." });
    }

    const member_id = await generateMemberId();

    await postgresql.query(
      `INSERT INTO members (member_id, email, first_name, last_name, phone, gender, education_institution, major, payment_reference_code)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
      [
        member_id,
        email,
        first_name,
        last_name,
        phone,
        gender || null,
        education_institution,
        major,
        payment_reference_code,
      ]
    );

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
        <p>Don't reply to this email. If you need help, contact <a href="mailto:contact@mscbd.org" style="color: #3498db;">contact@mscbd.org</a>.</p>

        <div style="text-align: center; margin-top: 20px;">
          <a href="https://mscbd.org" style="background: #3498db; color: #fff; text-decoration: none; padding: 6px 12px; border-radius: 5px; font-size: 16px; font-weight: bold; display: inline-block;">Visit MSC Website</a>
        </div>

        <p style="margin-top: 20px; font-size: 14px; color: #777; text-align: center;">
          Regards,<br>
          <strong>Millat Science Club Team</strong><br>
          <a href="mailto:contact@mscbd.org" style="color: #3498db;">contact@mscbd.org</a>
        </p>
      </div>
    </div>
  `,
    };

    mailtrap.sendMail(mailOptions, (error, info) => {
      if (error) {
        return res.status(500).send("Error sending email");
      }
      res.status(201).json({
        message: "Registration successful!",
      });
    });
  } catch (error) {
    res.status(500).json({ message: "Server error, please try again later.", msg: error });
  }
};

const getMemberList = async (req, res) => {
  try {
    const members = await postgresql.query(`SELECT * FROM members`);
    res.status(200).json({
      data: members.rows,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error, please try again later." });
  }
};

router.post("/register", registerMember);
router.get("/list", checkRole("admin"), getMemberList);

module.exports = router;
