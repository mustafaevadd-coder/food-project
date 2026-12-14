const db = require("../models");
const makeCrud = require("./crud.controller");

module.exports = makeCrud(db.order_items, db.Sequelize.Op);
