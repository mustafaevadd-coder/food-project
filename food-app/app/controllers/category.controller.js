const db = require("../models");
const makeCrud = require("./crud.controller");
const controller = makeCrud(db.categories, db.Sequelize.Op);
const { QueryTypes } = db.Sequelize;

function readId(req) {
  const raw = req.params.id;
  const id = Number(raw);
  if (!/^\d+$/.test(String(raw)) || !Number.isInteger(id) ||
      id < 1 || id > 2147483647) {
    throw Object.assign(new Error("Invalid identifier."), { status: 400 });
  }
  return id;
}

function fail(res, error) {
  return res.status(error.status || 500).json({
    message: error.status ? error.message : "Internal error."
  });
}

controller.getCategoryDishes = async (req, res) => {
  try {
    const id = readId(req);
    const rows = await db.sequelize.query(
      "SELECT d.* FROM dishes d WHERE d.category_id = :id ORDER BY d.dish_id",
      {
        replacements: { id },
        model: db.dishes,
        mapToModel: true,
        type: QueryTypes.SELECT
      }
    );
    return res.json(rows);
  } catch (error) { return fail(res, error); }
};

controller.getChildCategories = async (req, res) => {
  try {
    const id = readId(req);
    const rows = await db.sequelize.query(
      "SELECT c.* FROM categories c WHERE c.parent_id = :id ORDER BY c.category_id",
      {
        replacements: { id },
        model: db.categories,
        mapToModel: true,
        type: QueryTypes.SELECT
      }
    );
    return res.json(rows);
  } catch (error) { return fail(res, error); }
};

module.exports = controller;
