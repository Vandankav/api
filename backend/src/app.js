require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { connectDB, sequelize } = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const boardRoutes = require("./routes/boardRoutes");
const listRoutes = require("./routes/listRoutes");
const cardRoutes = require("./routes/cardRoutes");
const attachmentRoutes = require("./routes/attachmentRoutes");
const path = require("path");

require("./models/User");
require("./models/Account");
require("./models/Board");
require("./models/List");
require("./models/Card");
require("./models/Attachment");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/boards", boardRoutes);
app.use("/api/lists", listRoutes);
app.use("/api/cards", cardRoutes);

app.use("/api/attachments", attachmentRoutes);
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

connectDB();

sequelize.sync({ alter: true }).then(() => {
  console.log("✅ Tables synced");
});

app.get("/", (req, res) => {
  res.send("Backend API running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
