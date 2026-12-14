const db = require("../models");
const makeCrud = require("./crud.controller");

module.exports = makeCrud(db.categories, db.Sequelize.Op);
