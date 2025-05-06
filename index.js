require("dotenv").config();

const express = require("express");

const app = express();
const port = process.env.PORT || 4000;

const AuthController = require("./src/controllers/authController");
const UserController = require("./src/controllers/userController");
const MemberController = require("./src/controllers/memberController");
const EventController = require("./src/controllers/eventController");
const ResourceController = require("./src/controllers/resourceController");
const uploadController = require("./src/controllers/uploadController");

const {
 Q_createUserTable,
 Q_createSessionTable,
 Q_createMemberTable,
 Q_createEventTable,
 Q_functionUpdateTimestamp,
 Q_createResourcesTable,
 Q_createMemberRolesTable,
} = require("./src/utils/tables");
const { postgresql } = require("./src/utils/config");

/* Security */
const cors = require("cors");
const { commonCode, commonError } = require("./src/utils/errors");
app.use(
 cors({
  origin:
   process.env.NODE_ENV === "development"
    ? [/^(http:\/\/localhost(:\d+)?)$/]
    : [/\.mscbd\.org$/, "https://mscbd.org"],
  credentials: true,
 })
);
app.disable("x-powered-by");

/* Others */
const cookieParser = require("cookie-parser");
app.use(cookieParser());

/* Set up PostgreSQL client */
postgresql
 .connect()
 .then(() => console.log("Connected to PostgreSQL database"))
 .catch((err) => console.error("Connection error", err.stack));

/* Basic data setup */
try {
 Promise.all([
  postgresql.query(Q_functionUpdateTimestamp),
  postgresql.query(Q_createUserTable),
  postgresql.query(Q_createSessionTable),
  postgresql.query(Q_createMemberTable),
  postgresql.query(Q_createEventTable),
  postgresql.query(Q_createResourcesTable),
  postgresql.query(Q_createMemberRolesTable)
 ]);
} catch (err) {
 console.error("Error creating table", err.stack);
}

/* Middleware to parse different bodies */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* Application routes - v1 */
const welcome = (req, res) => {
 res.json({
  name: "MSC App API",
  version: "1.0.0",
 });
};
app.use("/uploads", express.static(__dirname + "/public/uploads"));
app.use("/api/v1/auth", AuthController);
app.use("/api/v1/user", UserController);
app.use("/api/v1/member", MemberController);
app.use("/api/v1/event", EventController);
app.use("/api/v1/resource", ResourceController);
app.use("/api/v1/upload", uploadController);
app.get("/sitemap.xml", (req, res) => {
 res.sendFile(__dirname + "/sitemap.xml");
});
app.get("*", welcome);

app.get("*", (req, res) => {
 res.status(404).send("");
});

/* Default error handler */
app.use((err, req, res, next) => {
 if (req.headersSent) {
  return next(err);
 }
 res.status(commonCode).json({
  error: {
   message: err.message || commonError,
   code: "",
  },
 });
});

/* Start the server */
app.listen(port, () => {
 console.log(
  `Running on http://localhost:${port} - ${
   process.env.NODE_ENV || "production"
  } mode`
 );
});
