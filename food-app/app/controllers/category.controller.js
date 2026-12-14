const db = require("../models");
const Category = db.categories;

exports.create = async (req, res) => {
  const { category_id, name, parent_id = null, description = null } = req.body || {};
  if (!Number.isInteger(category_id) || category_id <= 0 ||
      typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ message: "category_id and name are required." });
  }
  try {
    const category = await Category.create({
      category_id, name: name.trim(), parent_id, description
    });
    return res.status(201).json(category);
  } catch (err) {
    const status = /UniqueConstraint|ForeignKeyConstraint/.test(err.name) ? 409 :
      /Validation|DatabaseError/.test(err.name) ? 400 : 500;
    return res.status(status).json({ message: status === 500 ? "Internal error." : err.message });
  }
};

exports.findAll = (req, res) => res.json({ message: "GET /api/categories" });
const pending = (req, res) => res.status(501).json({ message: "Not implemented yet." });
exports.findOne = pending;
exports.update = pending;
exports.delete = pending;
exports.deleteAll = pending;
