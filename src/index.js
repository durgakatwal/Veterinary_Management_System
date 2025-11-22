import sequelize from "./config/database.js";
import express from "express";
import routes from "./handlers/index.js";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(express.json());
app.use("/", routes);
sequelize
  .sync()
  .then(() => console.log("Database connected."))
  .catch((err) => console.log("Error:", err));

app.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.PORT} port`);
});
