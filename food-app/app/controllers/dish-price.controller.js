const db = require("../models");
const makeCrud = require("./crud.controller");

module.exports = makeCrud(db.dish_prices, db.Sequelize.Op);
