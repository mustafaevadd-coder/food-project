module.exports = (sequelize, Sequelize) => {
  const Model = sequelize.define("restaurants", {
    restaurant_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true },
    name: { type: Sequelize.STRING(100), allowNull: false },
    address: { type: Sequelize.STRING(255), allowNull: false },
    phone: { type: Sequelize.STRING(20), allowNull: false },
  }, { tableName: "restaurants", timestamps: false });
  return Model;
};
