const jwt = require("jsonwebtoken");
const { postgresql } = require("../utils/config");

/**
 * How It's Multilayered:

    Layer 1: JWT stored in cookies.
    Layer 2: Session stored server-side in a database.
    Layer 3: Token validation using middleware ensures the request is from a valid and authenticated user.
 */

exports.checkAuth = async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) return res.status(401).json({ error: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const session = await postgresql.query(
      "SELECT * FROM sessions WHERE user_id = $1 AND token = $2",
      [decoded.userId, token]
    );

    if (session.rows.length === 0)
      return res.status(401).json({ error: "Session not found or invalid" });

    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
};

exports.checkRole = (role) => (req, res, next) => {
  if (req.userRole !== role) {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
};

