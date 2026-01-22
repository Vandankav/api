const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const Card = require("./Card");

const Attachment = sequelize.define(
  "Attachment",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    fileUrl: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "attachments",
    timestamps: true,
  },
);

Card.hasMany(Attachment, { foreignKey: "cardId", onDelete: "CASCADE" });
Attachment.belongsTo(Card, { foreignKey: "cardId" });

module.exports = Attachment;
