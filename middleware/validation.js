const { body, validationResult } = require("express-validator");

const productValidation = [
  body("name")
    .notEmpty()
    .withMessage("Name is required"),

  body("price")
    .isNumeric()
    .withMessage("Price must be a number"),

  body("category")
    .notEmpty()
    .withMessage("Category is required"),

  body("stock")
    .isInt({ min: 0 })
    .withMessage("Stock must be zero or greater"),
];

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }

  next();
};

module.exports = {
  productValidation,
  validate,
};