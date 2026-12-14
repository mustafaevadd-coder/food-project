const db = require("../models");
const makeCrud = require("./crud.controller");

module.exports = makeCrud(db.pay_methods, db.Sequelize.Op);
