const { DataTypes } = require("sequelize");
const sequelize = require("../db");
const Leave = sequelize.define("Leave", {
  startDate: DataTypes.DATE,
  endDate: DataTypes.DATE,
  type: DataTypes.STRING,
  reason: DataTypes.STRING,
  status: {
    type: DataTypes.STRING,
    defaultValue: "Pending",
  },
});
module.exports = Leave;