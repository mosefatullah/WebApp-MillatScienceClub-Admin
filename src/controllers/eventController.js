const express = require("express");
const router = express.Router();

const { postgresql } = require("../utils/config");
const { commonError, commonCode } = require("../utils/errors");
const { checkAuth } = require("../middlewares/authMiddleware");

/** MAIN */

const getEventList = async (req, res) => {
 try {
  const result = await postgresql.query(`SELECT * FROM events`);
  return res.status(200).json({ data: result.rows });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

const createEvent = async (req, res) => {
 const {
  title,
  picture,
  description,
  event_date,
  direct_link,
  registration_link,
 } = req.body;
 const errors = [];

 if (!title) errors.push({ field: "title", error: "Title field is required" });
 if (!picture)
  errors.push({ field: "picture", error: "Picture field is required" });
 if (!direct_link && !registration_link)
  errors.push({
   field: "direct_link",
   error: "Either direct link or registration link is required",
  });
 if (!event_date)
  errors.push({ field: "event_date", error: "Event date field is required" });

 if (errors.length > 0)
  return res.status(400).json({
   error: {
    message: "Missing required fields",
    code: "MISSING_FIELDS",
    errors,
   },
  });

 try {
  const result = await postgresql.query(
   `INSERT INTO events (title, picture, description, event_date, direct_link, registration_link) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
   [
    title,
    picture,
    description || null,
    event_date,
    direct_link || null,
    registration_link || null,
   ]
  );
  return res.status(201).json({ data: result.rows[0] });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

/* ROUTES */

router.get("/list", checkAuth, getEventList);
router.post("/create", checkAuth, createEvent);

module.exports = router;
