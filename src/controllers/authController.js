const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const express = require("express");
const passport = require("../utils/passport");
const validator = require("validator");
const passwordValidator = require("password-validator");
const rateLimit = require("express-rate-limit");
const { postgresql } = require("../utils/config");
const { checkAuth } = require("../middlewares/authMiddleware");

const router = express.Router();

const schema = new passwordValidator();
schema
  .is()
  .min(8)
  .is()
  .max(20)
  .has()
  .uppercase()
  .has()
  .lowercase()
  .has()
  .digits()
  .has()
  .symbols()
  .has()
  .not()
  .spaces();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000 /* 5 requests per 15 minutes */,
  max: 5 /* Limit each IP to 5 requests per windowMs */,
  message: "Too many login attempts from this IP, please try again later.",
});

/* FUNCTIONS */
const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;

  const errors = [];

  if (!name) errors.push({ field: "name", error: "Name field is required" });
  if (!email) errors.push({ field: "email", error: "Email field is required" });
  if (!password)
    errors.push({ field: "password", error: "Password field is required" });
  if (email && !validator.isEmail(email))
    errors.push({ field: "email", error: "Invalid email format" });
  if (password && !schema.validate(password)) {
    errors.push({
      field: "password",
      error:
        "Password must be at least 8 characters long, contain a digit, an uppercase letter, a lowercase letter, and a special character",
    });
  }

  if (errors.length > 0) return res.status(400).json({ errors });

  try {
    const userExists = await postgresql.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );
    if (userExists.rows.length)
      return res.status(400).json({ error: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await postgresql.query(
      "INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role",
      [name, email, hashedPassword, role]
    );
    res.status(201).json({ message: "User registered", user: result.rows[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const loginUser = [
  loginLimiter,
  async (req, res) => {
    const { email, password } = req.body;

    const errors = [];

    if (!email)
      errors.push({ field: "email", error: "Email field is required" });
    if (!password)
      errors.push({ field: "password", error: "Password field is required" });
    if (email && !validator.isEmail(email))
      errors.push({ field: "email", error: "Invalid email format" });

    if (errors.length > 0) return res.status(400).json({ errors });

    try {
      const user = await postgresql.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
      );
      if (!user.rows.length)
        return res
          .status(400)
          .json({ error: "Invalid credentials: Email not found" });

      const isMatch = await bcrypt.compare(password, user.rows[0].password);
      if (!isMatch)
        return res
          .status(400)
          .json({ error: "Invalid credentials: Incorrect password" });

      const token = jwt.sign(
        { userId: user.rows[0].id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );
      const existingSession = await postgresql.query(
        "SELECT * FROM sessions WHERE user_id = $1 AND device_info = $2",
        [user.rows[0].id, req.headers["user-agent"]]
      );

      if (existingSession.rows.length > 0) {
        await postgresql.query(
          "UPDATE sessions SET token = $1, expires_at = NOW() + INTERVAL '7 days' WHERE user_id = $2 AND device_info = $3",
          [token, user.rows[0].id, req.headers["user-agent"]]
        );
      } else {
        await postgresql.query(
          "INSERT INTO sessions (user_id, token, device_info, expires_at) VALUES ($1, $2, $3, NOW() + INTERVAL '7 days')",
          [user.rows[0].id, token, req.headers["user-agent"]]
        );
      }
      res.cookie("token", token, {
        httpOnly: true,
        secure:
          process.env.NODE_ENV ===
          "production" /* Ensure cookies are sent over HTTPS in production */,
        maxAge: 7 * 24 * 60 * 60 * 1000 /* 7 days expiration */,
        sameSite: "Strict" /* Improve security against cross-site attacks */,
      });
      res.json({ message: "Login successful" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
];
const logoutUser = async (req, res) => {
  const token = req.cookies.token;

  if (!token) return res.status(400).json({ error: "No token found" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.userId;

    await postgresql.query(
      "DELETE FROM sessions WHERE user_id = $1 AND token = $2",
      [userId, token]
    );

    res.clearCookie("token");

    res.json({ message: "Logged out successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* ROUTES */

router.post("/signup", registerUser);
router.post("/login", loginUser);
router.post("/logout", checkAuth, logoutUser);

router.get("/check", checkAuth, (req, res)=>{
  res.send("Checking Successful");
});

router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    res.send("Google Login Successful");
  }
);

module.exports = router;
