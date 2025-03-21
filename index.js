require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();
const port = process.env.PORT || 3000;

const AuthController = require("./src/controllers/authController");
const MemberController = require("./src/controllers/memberController");


const {
  Q_createUserTable,
  Q_createSessionTable,
  Q_createMemberTable
} = require("./src/utils/tables");
const { postgresql } = require("./src/utils/config");

/* CORS Configuration (Security) */
const cors = require("cors");
app.use(
  cors({
    origin:
      process.env.NODE_ENV === "development"
        ? "http://localhost:5173"
        : [/\.mscbd\.org$/, "https://mscbd.org"],
    credentials: true,
  })
);

/* Others */
app.use(cookieParser());

/* Set up PostgreSQL client */
postgresql
  .connect()
  .then(() => console.log("Connected to PostgreSQL database"))
  .catch((err) => console.error("Connection error", err.stack));

/* Basic data setup */
try {
  Promise.all([
    postgresql.query(Q_createUserTable),
    postgresql.query(Q_createSessionTable),
    postgresql.query(Q_createMemberTable),
  ]);
} catch (err) {
  console.error("Error creating table", err.stack);
}

/* Middleware to parse JSON bodies */
app.use(express.json());

/* Application routes - v1 */
app.get("/api/v1", (req, res) => {
  res.json({
    name: "MSC App API",
    version: "1.0.0",
  });
});
app.use("/api/v1/auth", AuthController);
app.use("/api/v1/member", MemberController);

app.get("*", (req, res) => {
  res.status(404).send("");
});

/* Default error handler */
app.use((err, req, res, next) => {
  if (req.headersSent) {
    return next(err);
  }
  res.status(500).json({
    error: err.message || err || "Internal Server Error",
  });
});

/* Sample endpoint to get all members
app.get("/members", async (req, res) => {
  try {
    const result = await client.query("SELECT * FROM members");
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Sample endpoint to add a new member
app.post("/members", async (req, res) => {
  const { name, email, role } = req.body;
  try {
    const result = await client.query(
      "INSERT INTO members(name, email, role) VALUES($1, $2, $3) RETURNING *",
      [name, email, role]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});*/

/* Start the server */
app.listen(port, () => {
  console.log(
    `Running on http://localhost:${port} - ${
      process.env.NODE_ENV || "production"
    } mode`
  );
});
