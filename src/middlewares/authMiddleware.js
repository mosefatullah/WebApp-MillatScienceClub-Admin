const jwt = require("jsonwebtoken");
const { postgresql } = require("../utils/config");
const { commonCode, commonError } = require("../utils/errors");

/**
 * How It's Multilayered:

    Layer 1: JWT stored in cookies.
    Layer 2: Session stored server-side in a database.
    Layer 3: Token validation using middleware ensures the request is from a valid and authenticated user.
 */

exports.checkAuth = async (req, res, next) => {
 const token = req.cookies.token;

 if (!token)
  return res
   .status(401)
   .json({ error: { message: "Unauthorized", code: "ERROR" } });

 try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  const session = await postgresql.query(
   "SELECT * FROM sessions WHERE user_id = $1 AND token = $2",
   [decoded.userId, token]
  );

  if (session.rows.length === 0)
   return res
    .status(401)
    .json({ error: { message: "Unauthorized", code: "ERROR_INVALID-TOKEN" } });

  req.user = decoded;
  next();
 } catch (error) {
  res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};

exports.checkRole = (role) => async (req, res, next) => {
 try {
  const token = req.cookies.token;
  if (!token) {
   return res
    .status(401)
    .json({ error: { message: "Unauthorized", code: "ERROR" } });
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const userId = decoded.userId;

  const result = await postgresql.query(
   "SELECT role FROM users WHERE id = $1",
   [userId]
  );

  if (result.rows.length === 0) {
   return res
    .status(404)
    .json({ error: { message: "Unauthorized", code: "ERROR_INVALID-TOKEN" } });
  }

  if (result.rows[0].role !== role) {
   return res
    .status(403)
    .json({ error: { message: "Access forbidden", code: "ERROR_FORBIDDEN" } });
  }

  next();
 } catch (err) {
  return res
   .status(commonCode)
   .json({ error: { message: commonError, code: "ERROR" } });
 }
};
