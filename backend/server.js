const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const sequelize = require("./db");
const User = require("./models/User");
const Attendance = require("./models/Attendance");
const Leave = require("./models/Leave");
const app = express();
const { Op } = require("sequelize");
app.use(cors());
app.use(express.json());
const SECRET = "secret123";
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.status(401).json({ message: "No token" });
  try {
    jwt.verify(token, SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token expired" });
  }
};
sequelize.sync().then(async () => {
  console.log("Tables created");
  await User.findOrCreate({
    where: { username: "admin" },
    defaults: { password: "1234" },
  });
});
app.get("/", (req, res) => {
  res.send("Backend is running");
});
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ where: { username, password } });
  if (!user) return res.json({ message: "Invalid credentials" });
  const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: "15m" });
  res.json({ token });
});
app.post("/checkin", verifyToken, async (req, res) => {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);
  const existing = await Attendance.findOne({
    where: {
      createdAt: {
        [Op.between]: [startOfDay, endOfDay],
      },
    },
  });
  if (existing && existing.checkIn) {
    return res.json({ message: "Already checked in today ❌" });
  }
  const record = await Attendance.create({
    checkIn: new Date(),
  });
  res.json(record);
});
app.post("/checkout", verifyToken, async (req, res) => {
  const record = await Attendance.findOne({
    order: [["createdAt", "DESC"]],
  });
  if (!record) return res.json({ message: "No checkin found" });
  record.checkOut = new Date();
  await record.save();
  res.json(record);
});
app.get("/records", verifyToken, async (req, res) => {
  const records = await Attendance.findAll();
  res.json(records);
});
app.post("/leave", verifyToken, async (req, res) => {
  const leave = await Leave.create(req.body);
  res.json(leave);
});
app.get("/leaves", verifyToken, async (req, res) => {
  const leaves = await Leave.findAll();
  res.json(leaves);
});
app.get("/status", verifyToken, async (req, res) => {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);
  const record = await Attendance.findOne({
    where: {
      createdAt: {
        [Op.between]: [startOfDay, endOfDay],
      },
    },
  });
  if (!record) {
    return res.json({ status: "Not checked in" });
  }
  if (record.checkIn && !record.checkOut) {
    return res.json({ status: "Checked in" });
  }
  if (record.checkIn && record.checkOut) {
    return res.json({ status: "Checked out" });
  }
});
app.listen(5000, () => console.log("Server running"));