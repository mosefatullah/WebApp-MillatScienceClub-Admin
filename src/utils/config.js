
const nodemailer = require("nodemailer");
const { Client } = require("pg");

/* PostgreSQL Configuration */
exports.postgresql = new Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

/* Mailtrap Configuration */
exports.mailtrap = nodemailer.createTransport({
  host: "live.smtp.mailtrap.io",
  port: 587,
  auth: {
    user: "api",
    pass: "b4607524171d91a81233b9570585a83d",
  },
});