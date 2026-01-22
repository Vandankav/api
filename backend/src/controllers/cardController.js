const Card = require("../models/Card");

const createCard = async (req, res) => {
  try {
    const { title, description, dueDate, listId } = req.body;

    if (!title || !listId) {
      return res.status(400).json({ message: "Title and listId required" });
    }

    const lastCard = await Card.findOne({
      where: { listId },
      order: [["position", "DESC"]],
    });

    const position = lastCard ? lastCard.position + 1 : 1;

    const card = await Card.create({
      title,
      description,
      dueDate,
      listId,
      position,
    });

    res.status(201).json(card);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const getCardsByList = async (req, res) => {
  try {
    const { listId } = req.params;

    const cards = await Card.findAll({
      where: { listId },
      order: [["position", "ASC"]],
    });

    res.json(cards);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const moveCard = async (req, res) => {
  try {
    const { cardId } = req.params;
    const { newListId, newPosition } = req.body;

    const card = await Card.findByPk(cardId);
    if (!card) {
      return res.status(404).json({ message: "Card not found" });
    }

    await Card.increment(
      { position: -1 },
      {
        where: {
          listId: card.listId,
          position: { [require("sequelize").Op.gt]: card.position },
        },
      },
    );

    await Card.increment(
      { position: 1 },
      {
        where: {
          listId: newListId,
          position: { [require("sequelize").Op.gte]: newPosition },
        },
      },
    );

    card.listId = newListId;
    card.position = newPosition;
    await card.save();

    res.json({ message: "Card moved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createCard, getCardsByList, moveCard };
