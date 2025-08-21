const express = require("express");
const upload = require("../middlewares/upload");
const productController = require("../controllers/productController");

const router = express.Router();

router.post(
  "/",
  upload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "images", maxCount: 10 },
  ]),
  productController.addProduct
);

router.get("/", productController.getProducts);
router.get("/:id", productController.getProduct);

module.exports = router;
