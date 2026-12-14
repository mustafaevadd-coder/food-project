module.exports = (sequelize, Sequelize) => {
  const Model = sequelize.define("order_items", {
    item_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true },
    order_id: { type: Sequelize.INTEGER, allowNull: false, unique: "order_items_unique_1", references: { model: "orders", key: "order_id" }, onDelete: "RESTRICT", onUpdate: "NO ACTION" },
    dish_id: { type: Sequelize.INTEGER, allowNull: false, unique: "order_items_unique_1", references: { model: "dishes", key: "dish_id" }, onDelete: "RESTRICT", onUpdate: "NO ACTION" },
    quantity: { type: Sequelize.INTEGER, allowNull: false },
    unit_price: { type: Sequelize.DECIMAL(10,2), allowNull: false },
  }, { tableName: "order_items", timestamps: false });
  return Model;
};
