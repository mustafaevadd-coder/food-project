module.exports = (sequelize, Sequelize) => {
  const Model = sequelize.define("recipe_items", {
    dish_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true, references: { model: "dishes", key: "dish_id" }, onDelete: "RESTRICT", onUpdate: "NO ACTION" },
    ingredient_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true, references: { model: "ingredients", key: "ingredient_id" }, onDelete: "RESTRICT", onUpdate: "NO ACTION" },
    grams: { type: Sequelize.DECIMAL(8,2), allowNull: false },
  }, { tableName: "recipe_items", timestamps: false });
  return Model;
};
