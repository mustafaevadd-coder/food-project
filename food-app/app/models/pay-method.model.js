module.exports = (sequelize, Sequelize) => {
  const Model = sequelize.define("pay_methods", {
    method_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true },
    name: { type: Sequelize.STRING(100), allowNull: false, unique: true },
    active: { type: Sequelize.BOOLEAN, allowNull: false },
  }, { tableName: "pay_methods", timestamps: false });
  return Model;
};
