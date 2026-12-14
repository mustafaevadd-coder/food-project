const cfg = require("../config/db.config");
const Sequelize = require("sequelize");
const sequelize = new Sequelize(cfg.DB, cfg.USER, cfg.PASSWORD, {
  host: cfg.HOST, dialect: cfg.dialect, port: cfg.port, pool: cfg.pool,
  define: { underscored: true }
});
const categories = require("./category.model")(sequelize, Sequelize);
const restaurants = require("./restaurant.model")(sequelize, Sequelize);
const customers = require("./customer.model")(sequelize, Sequelize);
const pay_methods = require("./pay-method.model")(sequelize, Sequelize);
const statuses = require("./status.model")(sequelize, Sequelize);
const couriers = require("./courier.model")(sequelize, Sequelize);
const ingredients = require("./ingredient.model")(sequelize, Sequelize);
const dishes = require("./dish.model")(sequelize, Sequelize);
const orders = require("./order.model")(sequelize, Sequelize);
const dish_prices = require("./dish-price.model")(sequelize, Sequelize);
const order_items = require("./order-item.model")(sequelize, Sequelize);
const payments = require("./payment.model")(sequelize, Sequelize);
const deliveries = require("./delivery.model")(sequelize, Sequelize);
const status_history = require("./status-history.model")(sequelize, Sequelize);
const reviews = require("./review.model")(sequelize, Sequelize);
const recipe_items = require("./recipe-item.model")(sequelize, Sequelize);

const db = { Sequelize, sequelize, categories, restaurants, customers, pay_methods, statuses, couriers, ingredients, dishes, orders, dish_prices, order_items, payments, deliveries, status_history, reviews, recipe_items };

require("./references.model")(db);
module.exports = db;
