const db = require("../models");
const makeCrud = require("./crud.controller");
const controller = makeCrud(db.dishes, db.Sequelize.Op);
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

controller.getDishCategoryName = async (req, res) => {
  try {
    const id = readId(req);
    const rows = await db.sequelize.query(
      'SELECT c.name FROM categories c JOIN dishes d ON c.category_id = d.category_id WHERE d.dish_id = ?',
      { replacements: [id],
      type: QueryTypes.SELECT }
    );
    return rows.length ? res.json(rows[0])
      : res.status(404).json({ message: "Record not found." });
  } catch (error) { return fail(res, error); }
};

controller.getDishCategory = async (req, res) => {
  try {
    const id = readId(req);
    const rows = await db.sequelize.query(
      'SELECT c.* FROM categories c JOIN dishes d ON c.category_id = d.category_id WHERE d.dish_id = :id',
      { replacements: { id },
      model: db.categories,
      mapToModel: true,
      type: QueryTypes.SELECT }
    );
    return rows.length ? res.json(rows[0])
      : res.status(404).json({ message: "Record not found." });
  } catch (error) { return fail(res, error); }
};

controller.getDishRestaurant = async (req, res) => {
  try {
    const id = readId(req);
    const rows = await db.sequelize.query(
      "SELECT r.* FROM restaurants r JOIN dishes d ON r.restaurant_id = d.restaurant_id WHERE d.dish_id = :id",
      {
        replacements: { id },
        model: db.restaurants,
        mapToModel: true,
        type: QueryTypes.SELECT
      }
    );
    return rows.length ? res.json(rows[0])
      : res.status(404).json({ message: "Record not found." });
  } catch (error) { return fail(res, error); }
};

controller.getDishIngredients = async (req, res) => {
  try {
    const id = readId(req);
    const rows = await db.sequelize.query(
      "SELECT i.* FROM ingredients i JOIN recipe_items ri ON i.ingredient_id = ri.ingredient_id WHERE ri.dish_id = :id ORDER BY i.ingredient_id",
      {
        replacements: { id },
        model: db.ingredients,
        mapToModel: true,
        type: QueryTypes.SELECT
      }
    );
    return res.json(rows);
  } catch (error) { return fail(res, error); }
};

controller.getDishPrices = async (req, res) => {
  try {
    const id = readId(req);
    const rows = await db.sequelize.query(
      "SELECT p.* FROM dish_prices p WHERE p.dish_id = :id ORDER BY p.starts_at, p.price_id",
      {
        replacements: { id },
        model: db.dish_prices,
        mapToModel: true,
        type: QueryTypes.SELECT
      }
    );
    return res.json(rows);
  } catch (error) { return fail(res, error); }
};

module.exports = controller;
