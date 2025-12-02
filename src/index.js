import sequelize from "./config/database.js";
import express from "express";
import routes from "./handlers/index.js";
import dotenv from "dotenv";
dotenv.config();

import Pet from "./models/pet.js";
import Appointment from "./models/appointment.js";
import applyAssociations from "./models/associations.js";

const app = express();
app.use(express.json());
app.use("/", routes);

//Apply relationship
applyAssociations();

sequelize
  .sync({ alter: true }) //alter:true=it auto update schema
  .then(() => console.log("Database connected."))
  .catch((err) => console.log("Error:", err));

app.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.PORT} port`);
});
