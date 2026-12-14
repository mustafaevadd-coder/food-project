const path = require("node:path");
require("dotenv").config({path: path.join(__dirname, "../.env")});
const express = require("express");
const cors = require("cors");
const db = require("./app/models");
const app = express();
app.use(cors({ origin: "http://localhost:8081" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.json({ message: "Welcome to food-app application." });
});
require("./app/routes/category.routes")(app);
const port = Number(process.env.NODE_DOCKER_PORT || 8080);
db.sequelize.sync().then(() => {
  console.log("Synced db.");
  app.listen(port, () => console.log("Server is running on port " + port + "."));
}).catch(err => {
  console.error("Failed to sync db:", err.message);
  process.exit(1);
});
