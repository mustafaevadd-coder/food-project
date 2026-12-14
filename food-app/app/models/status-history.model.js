module.exports = (sequelize, Sequelize) => {
  const Model = sequelize.define("status_history", {
    event_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true },
    order_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: "orders", key: "order_id" }, onDelete: "RESTRICT", onUpdate: "NO ACTION" },
    status_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: "statuses", key: "status_id" }, onDelete: "RESTRICT", onUpdate: "NO ACTION" },
    changed_at: { type: Sequelize.DATE, allowNull: false },
  }, { tableName: "status_history", timestamps: false });
  return Model;
};
