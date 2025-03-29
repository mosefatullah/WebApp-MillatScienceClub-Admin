const express = require("express");
const router = express.Router();

const { checkRole, checkAuth } = require("../middlewares/authMiddleware");
const { commonCode, commonError } = require("../utils/errors");
const { postgresql } = require("../utils/config");

const getResourceList = async (req, res) => {
 try {
  const query = `SELECT * FROM resources`;
  const result = await postgresql.query(query);
  res.status(200).json({ data: result.rows });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

const deleteResource = async (req, res) => {
 const { id } = req.params;
 try {
  await postgresql.query("DELETE FROM resources WHERE id = $1", [id]);
  res.status(200).json({ data: { message: "Resource deleted successfully" } });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

const addResource = async (req, res) => {
 try {
  const { title, description, file_url, thumbnail_url, tags } = req.body;
  const errors = [];

  if (!title) errors.push({ field: "title", error: "Title field is required" });
  if (!file_url && !thumbnail_url && !description)
   errors.push({
    field: "file_url",
    error: "Either file URL or thumbnail URL or description is required",
   });

  if (errors.length > 0) {
   return res.status(400).json({
    error: {
     message: "Missing required fields",
     code: "MISSING_FIELDS",
     errors,
    },
   });
  }

  const query = `
      INSERT INTO resources (title, description, file_url, thumbnail_url, tags)
      VALUES ($1, $2, $3, $4, $5) RETURNING *`;
  const values = [
   title,
   description || null,
   file_url || null,
   thumbnail_url || null,
   tags || null,
  ];
  const result = await postgresql.query(query, values);

  return res.status(201).json({ data: result.rows[0] });
 } catch (error) {
    console.log(error);
    
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

/* ROUTES */

router.get("/list", checkAuth, getResourceList);
router.delete("/:id", checkAuth, deleteResource);
router.post("/create", checkAuth, addResource);

module.exports = router;
