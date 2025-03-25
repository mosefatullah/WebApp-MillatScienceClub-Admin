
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
  host: "live." + process.env.MAILTRAP_HOST,
  port: process.env.MAILTRAP_PORT,
  auth: {
    user: process.env.MAILTRAP_USER,
    pass: process.env.MAILTRAP_PASSWORD,
  },
});
exports.bulkmail = nodemailer.createTransport({
  host: "bulk." + process.env.MAILTRAP_HOST,
  port: process.env.MAILTRAP_PORT,
  auth: {
    user: process.env.MAILTRAP_USER,
    pass: process.env.MAILTRAP_PASSWORD,
  },
});