const express = require("express");
const {
  createList,
  getListsByBoard,
} = require("../controllers/listController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createList);
router.get("/board/:boardId", protect, getListsByBoard);

module.exports = router;
