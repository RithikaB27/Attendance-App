const { DataTypes } = require("sequelize");
const sequelize = require("../db");
const Attendance = sequelize.define("Attendance", {
  checkIn: DataTypes.DATE,
  checkOut: DataTypes.DATE,
});
module.exports = Attendance;