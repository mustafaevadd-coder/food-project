module.exports = (sequelize, Sequelize) => {
  const Model = sequelize.define("statuses", {
    status_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true },
    name: { type: Sequelize.STRING(100), allowNull: false, unique: true },
    description: { type: Sequelize.TEXT, allowNull: true },
  }, { tableName: "statuses", timestamps: false });
  return Model;
};
