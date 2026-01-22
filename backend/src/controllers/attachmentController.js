const Attachment = require("../models/Attachment");

const uploadAttachment = async (req, res) => {
  try {
    const { cardId } = req.params;

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const attachment = await Attachment.create({
      cardId,
      fileUrl: `/uploads/${req.file.filename}`,
    });

    res.status(201).json({
      message: "Attachment uploaded",
      attachment,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const getAttachments = async (req, res) => {
  try {
    const { cardId } = req.params;

    const attachments = await Attachment.findAll({
      where: { cardId },
    });

    res.json(attachments);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { uploadAttachment, getAttachments };
