const List = require("../models/List");
const Board = require("../models/Board");

const createList = async (req, res) => {
  try {
    const { name, boardId } = req.body;

    if (!name || !boardId) {
      return res.status(400).json({ message: "Name and boardId are required" });
    }

    const board = await Board.findByPk(boardId);
    if (!board) {
      return res.status(404).json({ message: "Board not found" });
    }

    const lastList = await List.findOne({
      where: { boardId },
      order: [["position", "DESC"]],
    });

    const position = lastList ? lastList.position + 1 : 1;

    const list = await List.create({
      name,
      boardId,
      position,
    });

    res.status(201).json({
      message: "List created successfully",
      list,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const getListsByBoard = async (req, res) => {
  try {
    const { boardId } = req.params;

    const lists = await List.findAll({
      where: { boardId },
      order: [["position", "ASC"]],
    });

    res.json(lists);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createList, getListsByBoard };
