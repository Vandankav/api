const express = require("express");
const {
  createCard,
  getCardsByList,
  moveCard,
} = require("../controllers/cardController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createCard);
router.get("/list/:listId", protect, getCardsByList);
router.put("/:cardId/move", protect, moveCard);

module.exports = router;
