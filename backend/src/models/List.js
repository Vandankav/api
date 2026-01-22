const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const Board = require("./Board");

const List = sequelize.define(
  "List",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    position: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "lists",
    timestamps: true,
  },
);

Board.hasMany(List, { foreignKey: "boardId", onDelete: "CASCADE" });
List.belongsTo(Board, { foreignKey: "boardId" });

module.exports = List;
