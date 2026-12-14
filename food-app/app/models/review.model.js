module.exports = (sequelize, Sequelize) => {
  const Model = sequelize.define("reviews", {
    review_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true },
    order_id: { type: Sequelize.INTEGER, allowNull: false, unique: true, references: { model: "orders", key: "order_id" }, onDelete: "RESTRICT", onUpdate: "NO ACTION" },
    rating: { type: Sequelize.INTEGER, allowNull: false },
    comment: { type: Sequelize.TEXT, allowNull: true },
    created_at: { type: Sequelize.DATE, allowNull: false },
  }, { tableName: "reviews", timestamps: false });
  return Model;
};
