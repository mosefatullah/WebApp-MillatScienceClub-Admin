const express = require("express");
const router = express.Router();

const path = require("path");
const multer = require("multer");

const { checkAuth } = require("../middlewares/authMiddleware");
const { commonError, commonCode } = require("../utils/errors");

const m_allowedImages = [
 "image/jpeg",
 "image/png",
 "image/gif",
 "image/jpg",
 "image/webp",
];
const m_uploadImage = multer({
 storage: multer.diskStorage({
  destination: (req, file, cb) => {
   cb(null, "public/uploads/images");
  },
  filename: (req, file, cb) => {
   const extension = path.extname(file.originalname);
   cb(null, Date.now() + extension);
  },
 }),
 limits: { fileSize: 100000000 }, // limits file to 100mb
 fileFilter: (req, file, cb) => {
  if (!m_allowedImages.includes(file.mimetype)) {
   return cb(new Error("Invalid file type. Only images are allowed."));
  }
  cb(null, true);
 },
});

/** MAIN */
const uploadImage = async (req, res) => {
 try {
  const { host } = req.query;
  if (!req.file) {
   return res.status(400).json({
    error: {
     message: "No file uploaded",
     code: "NO_FILE",
    },
   });
  }

  return res.status(200).json({
   data: {
    file: req.file.filename,
    url: `${host}/uploads/images/${req.file.filename}`,
   },
  });
 } catch (error) {
  console.log(error);

  return res.status(commonCode).json({
   error: {
    message: commonError,
    code: "ERROR",
   },
  });
 }
};

/* ROUTES */
router.post("/image", checkAuth, m_uploadImage.single("image"), uploadImage);

module.exports = router;
