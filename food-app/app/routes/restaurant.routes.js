const controller = require("../controllers/restaurant.controller");
const router = require("express").Router();

router.post("/", controller.create);
router.get("/", controller.findAll);
router.get("/:id/dishes", controller.getRestaurantDishes);
router.get("/:id", controller.findOne);
router.put("/:id", controller.update);
router.delete("/:id", controller.delete);
router.delete("/", controller.deleteAll);

module.exports = (app) => {
  app.use("/api/restaurants", router);
};
