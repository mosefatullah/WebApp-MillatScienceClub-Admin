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

const deleteUser = async (req, res) => {
 const { id } = req.params;
 try {
  await postgresql.query("DELETE FROM users WHERE id = $1", [id]);
  res.status(200).json({ data: { message: "User deleted successfully" } });
 } catch (error) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

/* ROUTES */

router.get("/list", checkAuth, checkRole("admin"), getUserList);
router.delete("/:id", checkAuth, checkRole("admin"), deleteUser);

module.exports = router;
