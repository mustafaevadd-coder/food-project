const cfg = require("../config/db.config");
const Sequelize = require("sequelize");
const sequelize = new Sequelize(cfg.DB, cfg.USER, cfg.PASSWORD, {
  host: cfg.HOST, dialect: cfg.dialect, port: cfg.port, pool: cfg.pool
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

// Relations from the logical model (Lab 7)
dishes.belongsTo(restaurants, { as: "restaurant", foreignKey: "restaurant_id", targetKey: "restaurant_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
dishes.belongsTo(categories, { as: "category", foreignKey: "category_id", targetKey: "category_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
orders.belongsTo(customers, { as: "customer", foreignKey: "customer_id", targetKey: "customer_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
orders.belongsTo(restaurants, { as: "restaurant", foreignKey: "restaurant_id", targetKey: "restaurant_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
dish_prices.belongsTo(dishes, { as: "dish", foreignKey: "dish_id", targetKey: "dish_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
order_items.belongsTo(orders, { as: "order", foreignKey: "order_id", targetKey: "order_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
order_items.belongsTo(dishes, { as: "dish", foreignKey: "dish_id", targetKey: "dish_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
payments.belongsTo(orders, { as: "order", foreignKey: "order_id", targetKey: "order_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
payments.belongsTo(pay_methods, { as: "method", foreignKey: "method_id", targetKey: "method_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
deliveries.belongsTo(orders, { as: "order", foreignKey: "order_id", targetKey: "order_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
deliveries.belongsTo(couriers, { as: "courier", foreignKey: "courier_id", targetKey: "courier_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
status_history.belongsTo(orders, { as: "order", foreignKey: "order_id", targetKey: "order_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
status_history.belongsTo(statuses, { as: "status", foreignKey: "status_id", targetKey: "status_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
reviews.belongsTo(orders, { as: "order", foreignKey: "order_id", targetKey: "order_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
recipe_items.belongsTo(dishes, { as: "dish", foreignKey: "dish_id", targetKey: "dish_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });
recipe_items.belongsTo(ingredients, { as: "ingredient", foreignKey: "ingredient_id", targetKey: "ingredient_id", onDelete: "RESTRICT", onUpdate: "NO ACTION" });

module.exports = { Sequelize, sequelize, categories, restaurants, customers, pay_methods, statuses, couriers, ingredients, dishes, orders, dish_prices, order_items, payments, deliveries, status_history, reviews, recipe_items };
