module.exports = (sequelize, Sequelize) => {
  const Model = sequelize.define("customers", {
    customer_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true },
    name: { type: Sequelize.STRING(100), allowNull: false },
    phone: { type: Sequelize.STRING(20), allowNull: false, unique: true },
    email: { type: Sequelize.STRING(100), allowNull: true },
  }, { tableName: "customers", timestamps: false });
  return Model;
};
