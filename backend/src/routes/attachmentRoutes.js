const express = require("express");
const upload = require("../config/multer");
const protect = require("../middleware/authMiddleware");
const {
  uploadAttachment,
  getAttachments,
} = require("../controllers/attachmentController");

const router = express.Router();

router.post("/:cardId", protect, upload.single("file"), uploadAttachment);

router.get("/:cardId", protect, getAttachments);

module.exports = router;
