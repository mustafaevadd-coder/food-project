module.exports = (sequelize, Sequelize) => {
  const Model = sequelize.define("orders", {
    order_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true },
    customer_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: "customers", key: "customer_id" }, onDelete: "RESTRICT", onUpdate: "NO ACTION" },
    restaurant_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: "restaurants", key: "restaurant_id" }, onDelete: "RESTRICT", onUpdate: "NO ACTION" },
    created_at: { type: Sequelize.DATE, allowNull: false },
    address: { type: Sequelize.STRING(255), allowNull: false },
    delivery_fee: { type: Sequelize.DECIMAL(10,2), allowNull: false },
  }, { tableName: "orders", timestamps: false });
  return Model;
};
