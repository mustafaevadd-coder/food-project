const controller = require("../controllers/recipe-item.controller");
const router = require("express").Router();

router.post("/", controller.create);
router.get("/", controller.findAll);
router.get("/:dish_id/:ingredient_id", controller.findOne);
router.put("/:dish_id/:ingredient_id", controller.update);
router.delete("/:dish_id/:ingredient_id", controller.delete);
router.delete("/", controller.deleteAll);

module.exports = (app) => {
  app.use("/api/recipe-items", router);
};
