const router = require("express").Router();
const ctrl = require("../controllers/productController");

router.get("/", ctrl.getProducts);
router.post("/", ctrl.createProduct);
router.put("/:id", ctrl.updateProduct);
router.delete("/:id", ctrl.deleteProduct);
router.post("/in/:id", ctrl.stockIn);
router.post("/out/:id", ctrl.stockOut);

module.exports = router;
