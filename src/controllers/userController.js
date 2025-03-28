const express = require("express");
const router = express.Router();

const { checkRole, checkAuth } = require("../middlewares/authMiddleware");
const { commonCode, commonError } = require("../utils/errors");
const { postgresql } = require("../utils/config");

const getUserList = async (req, res) => {
 try {
  const query = `SELECT id, name, email, role FROM users`;
  const result = await postgresql.query(query);
  res.status(200).json({ data: result.rows });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

/* ROUTES */

router.get("/list", checkAuth, checkRole("admin"), getUserList);

module.exports = router;
