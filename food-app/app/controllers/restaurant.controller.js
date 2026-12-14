const db = require("../models");
const makeCrud = require("./crud.controller");

module.exports = makeCrud(db.restaurants, db.Sequelize.Op);
