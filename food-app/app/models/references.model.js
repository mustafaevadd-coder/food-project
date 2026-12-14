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
};
