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
 host: "live." + process.env.MAIL_HOST,
 port: process.env.MAIL_PORT,
 auth: {
  user: process.env.MAIL_USER,
  pass: process.env.MAIL_PASSWORD,
 },
 secure: false,
});
exports.bulkmail = nodemailer.createTransport({
 host: "bulk." + process.env.MAIL_HOST,
 port: process.env.MAIL_PORT,
 auth: {
  user: process.env.MAIL_USER,
  pass: process.env.MAIL_PASSWORD,
 },
 secure: false,
});
