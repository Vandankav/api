const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const Account = require("./Account");

const Board = sequelize.define(
  "Board",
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
  },
  {
    tableName: "boards",
    timestamps: true,
  },
);

Account.hasMany(Board, { foreignKey: "accountId" });
Board.belongsTo(Account, { foreignKey: "accountId" });

module.exports = Board;
