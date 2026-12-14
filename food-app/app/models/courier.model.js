module.exports = (sequelize, Sequelize) => {
  const Model = sequelize.define("couriers", {
    courier_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true },
    name: { type: Sequelize.STRING(100), allowNull: false },
    phone: { type: Sequelize.STRING(20), allowNull: false },
  }, { tableName: "couriers", timestamps: false });
  return Model;
};
