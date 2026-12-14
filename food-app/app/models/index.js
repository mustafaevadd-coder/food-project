const cfg = require("../config/db.config");
const Sequelize = require("sequelize");
const sequelize = new Sequelize(cfg.DB, cfg.USER, cfg.PASSWORD, {
  host: cfg.HOST, dialect: cfg.dialect, port: cfg.port, pool: cfg.pool
});
const tutorials = require("./tutorial.model")(sequelize, Sequelize);
module.exports = { Sequelize, sequelize, tutorials };
