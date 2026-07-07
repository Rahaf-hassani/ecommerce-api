const express = require("express");
const router = express.Router();

const {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const {
  productValidation,
  validate,
} = require("../middlewares/validation");

// GET
router.get("/", getProducts);

// POST
router.post(
  "/",
  productValidation,
  validate,
  createProduct
);

// PUT
router.put(
  "/:id",
  productValidation,
  validate,
  updateProduct
);

// DELETE
router.delete("/:id", deleteProduct);

module.exports = router;