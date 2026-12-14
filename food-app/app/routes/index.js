module.exports = (app) => {
  require("./category.routes")(app);
  require("./courier.routes")(app);
  require("./customer.routes")(app);
  require("./delivery.routes")(app);
  require("./dish-price.routes")(app);
  require("./dish.routes")(app);
  require("./ingredient.routes")(app);
  require("./order-item.routes")(app);
  require("./order.routes")(app);
  require("./pay-method.routes")(app);
  require("./payment.routes")(app);
  require("./recipe-item.routes")(app);
  require("./restaurant.routes")(app);
  require("./review.routes")(app);
  require("./status-history.routes")(app);
  require("./status.routes")(app);
};
