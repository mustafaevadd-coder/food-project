module.exports = (sequelize, Sequelize) => {
  const Model = sequelize.define("dishes", {
    dish_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true },
    restaurant_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: "restaurants", key: "restaurant_id" }, onDelete: "RESTRICT", onUpdate: "NO ACTION" },
    category_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: "categories", key: "category_id" }, onDelete: "RESTRICT", onUpdate: "NO ACTION" },
    name: { type: Sequelize.STRING(100), allowNull: false },
    weight_g: { type: Sequelize.INTEGER, allowNull: false },
    available: { type: Sequelize.BOOLEAN, allowNull: false },
  }, { tableName: "dishes", timestamps: false });
  return Model;
};
