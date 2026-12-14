module.exports = (db) => {

  // 1. Категории, блюда и рестораны
  db.categories.hasMany(db.categories, {
    as: "children", foreignKey: "parent_id", sourceKey: "category_id",
    onDelete: "SET NULL", onUpdate: "NO ACTION"
  });
  db.categories.belongsTo(db.categories, {
    as: "parent", foreignKey: "parent_id", targetKey: "category_id",
    onDelete: "SET NULL", onUpdate: "NO ACTION"
  });
  db.categories.hasMany(db.dishes, {
    as: "dishes", foreignKey: "category_id", sourceKey: "category_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.dishes.belongsTo(db.categories, {
    as: "category", foreignKey: "category_id", targetKey: "category_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.restaurants.hasMany(db.dishes, {
    as: "dishes", foreignKey: "restaurant_id", sourceKey: "restaurant_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.dishes.belongsTo(db.restaurants, {
    as: "restaurant", foreignKey: "restaurant_id", targetKey: "restaurant_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });

  // 2. История цен блюд
  db.dishes.hasMany(db.dish_prices, {
    as: "prices", foreignKey: "dish_id", sourceKey: "dish_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.dish_prices.belongsTo(db.dishes, {
    as: "dish", foreignKey: "dish_id", targetKey: "dish_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });

  // 3. Состав блюда и ингредиенты
  db.dishes.hasMany(db.recipe_items, {
    as: "recipeItems", foreignKey: "dish_id", sourceKey: "dish_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.recipe_items.belongsTo(db.dishes, {
    as: "dish", foreignKey: "dish_id", targetKey: "dish_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.ingredients.hasMany(db.recipe_items, {
    as: "recipeItems", foreignKey: "ingredient_id", sourceKey: "ingredient_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.recipe_items.belongsTo(db.ingredients, {
    as: "ingredient", foreignKey: "ingredient_id", targetKey: "ingredient_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });

  // 4. Заказы и история статусов
  db.customers.hasMany(db.orders, {
    as: "orders", foreignKey: "customer_id", sourceKey: "customer_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.orders.belongsTo(db.customers, {
    as: "customer", foreignKey: "customer_id", targetKey: "customer_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.restaurants.hasMany(db.orders, {
    as: "orders", foreignKey: "restaurant_id", sourceKey: "restaurant_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.orders.belongsTo(db.restaurants, {
    as: "restaurant", foreignKey: "restaurant_id", targetKey: "restaurant_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.orders.hasMany(db.status_history, {
    as: "statusHistory", foreignKey: "order_id", sourceKey: "order_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.status_history.belongsTo(db.orders, {
    as: "order", foreignKey: "order_id", targetKey: "order_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.statuses.hasMany(db.status_history, {
    as: "history", foreignKey: "status_id", sourceKey: "status_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.status_history.belongsTo(db.statuses, {
    as: "status", foreignKey: "status_id", targetKey: "status_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });

  // 5. Состав заказов, оплаты, доставка и отзывы
  db.orders.hasMany(db.order_items, {
    as: "items", foreignKey: "order_id", sourceKey: "order_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.order_items.belongsTo(db.orders, {
    as: "order", foreignKey: "order_id", targetKey: "order_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.dishes.hasMany(db.order_items, {
    as: "orderItems", foreignKey: "dish_id", sourceKey: "dish_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.order_items.belongsTo(db.dishes, {
    as: "dish", foreignKey: "dish_id", targetKey: "dish_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.orders.hasMany(db.payments, {
    as: "payments", foreignKey: "order_id", sourceKey: "order_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.payments.belongsTo(db.orders, {
    as: "order", foreignKey: "order_id", targetKey: "order_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.pay_methods.hasMany(db.payments, {
    as: "payments", foreignKey: "method_id", sourceKey: "method_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.payments.belongsTo(db.pay_methods, {
    as: "method", foreignKey: "method_id", targetKey: "method_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.orders.hasOne(db.deliveries, {
    as: "delivery", foreignKey: "order_id", sourceKey: "order_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.deliveries.belongsTo(db.orders, {
    as: "order", foreignKey: "order_id", targetKey: "order_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.couriers.hasMany(db.deliveries, {
    as: "deliveries", foreignKey: "courier_id", sourceKey: "courier_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.deliveries.belongsTo(db.couriers, {
    as: "courier", foreignKey: "courier_id", targetKey: "courier_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.orders.hasOne(db.reviews, {
    as: "review", foreignKey: "order_id", sourceKey: "order_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
  db.reviews.belongsTo(db.orders, {
    as: "order", foreignKey: "order_id", targetKey: "order_id",
    onDelete: "RESTRICT", onUpdate: "NO ACTION"
  });
};
