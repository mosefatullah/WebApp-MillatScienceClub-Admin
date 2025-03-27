const express = require("express");
const { postgresql } = require("../utils/config");
const { commonError, commonCode } = require("../utils/errors");
const router = express.Router();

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

router.get("/list", getEventList);

module.exports = router;
