const db = require("../models");
const makeCrud = require("./crud.controller");

module.exports = makeCrud(db.customers, db.Sequelize.Op);
