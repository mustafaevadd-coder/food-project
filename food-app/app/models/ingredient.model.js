module.exports = (sequelize, Sequelize) => {
  const Model = sequelize.define("ingredients", {
    ingredient_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true },
    name: { type: Sequelize.STRING(100), allowNull: false, unique: true },
  }, { tableName: "ingredients", timestamps: false });
  return Model;
};
