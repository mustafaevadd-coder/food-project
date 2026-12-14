module.exports = (sequelize, Sequelize) => {
  const Model = sequelize.define("payments", {
    payment_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true },
    order_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: "orders", key: "order_id" }, onDelete: "RESTRICT", onUpdate: "NO ACTION" },
    method_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: "pay_methods", key: "method_id" }, onDelete: "RESTRICT", onUpdate: "NO ACTION" },
    attempted_at: { type: Sequelize.DATE, allowNull: false },
    amount: { type: Sequelize.DECIMAL(10,2), allowNull: false },
    result: { type: Sequelize.STRING(20), allowNull: false },
  }, { tableName: "payments", timestamps: false });
  return Model;
};
