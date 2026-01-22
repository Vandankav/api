const Board = require("../models/Board");
const Account = require("../models/Account");

const createBoard = async (req, res) => {
  try {
    const { name } = req.body;
    const userId = req.userId;

    if (!name) {
      return res.status(400).json({ message: "Board name required" });
    }

    const account = await Account.findOne({ where: { userId } });
    if (!account) {
      return res.status(404).json({ message: "Account not found" });
    }

    const boardCount = await Board.count({
      where: { accountId: account.id },
    });

    if (account.type === "free" && boardCount >= 10) {
      return res.status(403).json({
        message: "Free account can create max 10 boards",
      });
    }

    const board = await Board.create({
      name,
      accountId: account.id,
    });

    res.status(201).json({
      message: "Board created",
      board,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const getBoards = async (req, res) => {
  try {
    const account = await Account.findOne({
      where: { userId: req.userId },
    });

    const boards = await Board.findAll({
      where: { accountId: account.id },
    });

    res.json(boards);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createBoard, getBoards };
