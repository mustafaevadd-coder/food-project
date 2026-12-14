module.exports = (sequelize, Sequelize) => {
  const Model = sequelize.define("deliveries", {
    delivery_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true },
    order_id: { type: Sequelize.INTEGER, allowNull: false, unique: true, references: { model: "orders", key: "order_id" }, onDelete: "RESTRICT", onUpdate: "NO ACTION" },
    courier_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: "couriers", key: "courier_id" }, onDelete: "RESTRICT", onUpdate: "NO ACTION" },
    assigned_at: { type: Sequelize.DATE, allowNull: false },
    picked_at: { type: Sequelize.DATE, allowNull: true },
    delivered_at: { type: Sequelize.DATE, allowNull: true },
  }, { tableName: "deliveries", timestamps: false });
  return Model;
};
