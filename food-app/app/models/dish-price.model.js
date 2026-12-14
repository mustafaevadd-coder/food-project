module.exports = (sequelize, Sequelize) => {
  const Model = sequelize.define("dish_prices", {
    price_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true },
    dish_id: { type: Sequelize.INTEGER, allowNull: false, unique: "dish_prices_unique_1", references: { model: "dishes", key: "dish_id" }, onDelete: "RESTRICT", onUpdate: "NO ACTION" },
    price: { type: Sequelize.DECIMAL(10,2), allowNull: false },
    starts_at: { type: Sequelize.DATE, allowNull: false, unique: "dish_prices_unique_1" },
    ends_at: { type: Sequelize.DATE, allowNull: true },
  }, { tableName: "dish_prices", timestamps: false });
  return Model;
};
