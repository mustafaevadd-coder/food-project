module.exports = (sequelize, Sequelize) => {
  const Model = sequelize.define("categories", {
    category_id: { type: Sequelize.INTEGER, allowNull: false, primaryKey: true },
    name: { type: Sequelize.STRING(100), allowNull: false },
    parent_id: { type: Sequelize.INTEGER, allowNull: true, references: { model: "categories", key: "category_id" }, onDelete: "SET NULL", onUpdate: "NO ACTION" },
    description: { type: Sequelize.TEXT, allowNull: true },
  }, { tableName: "categories", timestamps: false });
  Model.belongsTo(Model, { as: "parent", foreignKey: "parent_id", targetKey: "category_id", onDelete: "SET NULL", onUpdate: "NO ACTION" });
  return Model;
};
