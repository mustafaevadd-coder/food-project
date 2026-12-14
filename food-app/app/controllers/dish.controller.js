const db = require("../models");
const makeCrud = require("./crud.controller");

module.exports = makeCrud(db.dishes, db.Sequelize.Op);
