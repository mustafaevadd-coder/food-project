const db = require("../models");
const makeCrud = require("./crud.controller");

module.exports = makeCrud(db.recipe_items, db.Sequelize.Op);
