const db = require("../models");
const makeCrud = require("./crud.controller");

module.exports = makeCrud(db.status_history, db.Sequelize.Op);
