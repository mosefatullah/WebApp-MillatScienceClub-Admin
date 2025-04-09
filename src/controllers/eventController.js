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

const getEventById = async (req, res) => {
 const { id } = req.params;
 try {
  const result = await postgresql.query(
   `SELECT * FROM events WHERE event_id = $1`,
   [id]
  );
  if (result.rows.length === 0)
   return res.status(404).json({ error: { message: "Event not found" } });
  return res.status(200).json({ data: result.rows[0] });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

const deleteEvent = async (req, res) => {
 const { id } = req.params;
 try {
  await postgresql.query("DELETE FROM events WHERE event_id = $1", [id]);
  return res
   .status(200)
   .json({ data: { message: "Event deleted successfully" } });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

const updateEvent = async (req, res) => {
 const { id } = req.params;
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
   `UPDATE events SET title = $1, picture = $2, description = $3, event_date = $4, direct_link = $5, registration_link = $6 WHERE event_id = $7 RETURNING *`,
   [
    title,
    picture,
    description || null,
    event_date,
    direct_link || null,
    registration_link || null,
    id,
   ]
  );
  return res.status(200).json({ data: result.rows[0] });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

const getLatestEvent = async (req, res) => {
 try {
  const result = await postgresql.query(
   `SELECT * FROM events ORDER BY event_date DESC LIMIT 1`
  );
  return res.status(200).json({ data: result.rows[0] });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

/* ROUTES */

router.get("/list", getEventList);
router.get("/latest", getLatestEvent);
router.get("/:id", getEventById);
router.post("/create", checkAuth, createEvent);
router.delete("/:id", checkAuth, deleteEvent);
router.post("/update/:id", checkAuth, updateEvent);

module.exports = router;
