import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Appointment = sequelize.define("Appointment", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  reason: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  pet_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

export default Appointment;
