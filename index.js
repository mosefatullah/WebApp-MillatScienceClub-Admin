require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");
const { Client } = require("pg");

const app = express();
const port = process.env.PORT || 3000;

/* CORS Configuration (Security) */
const cors = require("cors");

app.use(
  cors({
    origin:
      process.env.NODE_ENV === "development"
        ? "*"
        : [/\.mscbd\.org$/, "https://mscbd.org"],
    credentials: true,
  })
);

/* Set up PostgreSQL client */
const client = new Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

/* Connect to PostgreSQL */
client
  .connect()
  .then(() => console.log("Connected to PostgreSQL database"))
  .catch((err) => console.error("Connection error", err.stack));

/* Mailtrap Configuration */
var transport = nodemailer.createTransport({
  host: "smtp.mailtrap.io",
  port: 587,
  auth: {
    user: "api",
    pass: "b4607524171d91a81233b9570585a83d",
  },
});

/* Middleware to parse JSON bodies */
app.use(express.json());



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
  console.log(`Server running on port ${port}`);
});
