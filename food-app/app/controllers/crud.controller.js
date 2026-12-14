// Common CRUD operations for every registered Sequelize model.
module.exports = (Model, Op) => {
  const attributes = Model.rawAttributes;
  const keys = Model.primaryKeyAttributes;
  const table = Model.tableName;

  const bad = (message) => Object.assign(new Error(message), { status: 400 });
  const fail = (res, err) => {
    let status = err.status;
    if (!status) {
      if (/UniqueConstraint|ForeignKeyConstraint/.test(err.name)) status = 409;
      else if (/Validation|DatabaseError/.test(err.name)) status = 400;
      else status = 500;
    }
    return res.status(status).json({ message: status === 500 ? "Internal error." : err.message });
  };

  const keyWhere = (req) => {
    const where = {};
    for (const key of keys) {
      const raw = keys.length === 1 ? req.params.id : req.params[key];
      const value = Number(raw);
      if (!/^\d+$/.test(String(raw)) || !Number.isInteger(value) ||
          value < 1 || value > 2147483647) throw bad("Invalid identifier: " + key);
      where[key] = value;
    }
    return where;
  };

  const values = (body, creating) => {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      throw bad("A JSON object is required.");
    }
    const data = {};
    for (const [key, value] of Object.entries(body)) {
      if (!Object.prototype.hasOwnProperty.call(attributes, key)) throw bad("Unknown field: " + key);
      if (!creating && keys.includes(key)) throw bad("Primary keys cannot be changed.");
      if (key === "name" && (typeof value !== "string" || !value.trim())) throw bad("Name is required.");
      data[key] = key === "name" ? value.trim() : value;
    }
    if (creating) {
      for (const [key, a] of Object.entries(attributes)) {
        if (a.allowNull === false && a.defaultValue === undefined &&
            !a.autoIncrement && (data[key] === undefined || data[key] === null)) {
          throw bad("Required field: " + key);
        }
      }
      for (const key of keys) {
        if (!Number.isInteger(data[key]) || data[key] < 1 || data[key] > 2147483647) {
          throw bad("A positive integer is required: " + key);
        }
      }
    } else if (!Object.keys(data).length) throw bad("No fields to update.");
    return data;
  };

  // CREATE: POST /api/<entity>
  const create = async (req, res) => {
    try {
      const row = await Model.create(values(req.body, true));
      return res.status(201).json(row);
    } catch (err) { return fail(res, err); }
  };

  // READ ALL: GET /api/<entity>?name=...
  const findAll = async (req, res) => {
    try {
      const where = {};
      if (attributes.name && typeof req.query.name === "string" && req.query.name.trim()) {
        where.name = { [Op.iLike]: "%" + req.query.name.trim() + "%" };
      }
      const rows = await Model.findAll({ where, order: keys.map(key => [key, "ASC"]) });
      return res.json(rows);
    } catch (err) { return fail(res, err); }
  };

  // READ ONE: GET /api/<entity>/:id
  const findOne = async (req, res) => {
    try {
      const row = await Model.findOne({ where: keyWhere(req) });
      return row ? res.json(row) : res.status(404).json({ message: "Record not found." });
    } catch (err) { return fail(res, err); }
  };

  // UPDATE: PUT /api/<entity>/:id
  const update = async (req, res) => {
    try {
      const row = await Model.findOne({ where: keyWhere(req) });
      if (!row) return res.status(404).json({ message: "Record not found." });
      await row.update(values(req.body, false));
      return res.json(row);
    } catch (err) { return fail(res, err); }
  };

  // DELETE ONE: DELETE /api/<entity>/:id
  const deleteOne = async (req, res) => {
    try {
      const count = await Model.destroy({ where: keyWhere(req) });
      return count ? res.json({ deleted: count }) : res.status(404).json({ message: "Record not found." });
    } catch (err) { return fail(res, err); }
  };

  // DELETE ALL: explicit confirmation required; foreign keys remain enforced.
  const deleteAll = async (req, res) => {
    try {
      if (req.get("X-Confirm-Delete-All") !== table) {
        return res.status(400).json({ message: "Mass deletion requires confirmation: " + table });
      }
      const count = await Model.destroy({ where: {} });
      return res.json({ deleted: count });
    } catch (err) { return fail(res, err); }
  };

  return { create, findAll, findOne, update, delete: deleteOne, deleteAll };
};
