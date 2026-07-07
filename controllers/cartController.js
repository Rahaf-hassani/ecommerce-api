const Cart = require("../models/Cart");

// GET ALL CARTS
const getCarts = async (req, res, next) => {
  try {
    const carts = await Cart.find().populate("productId");
    res.status(200).json(carts);
  } catch (error) {
    next(error);
  }
};

// CREATE CART
const createCart = async (req, res, next) => {
  try {
    const cart = await Cart.create(req.body);
    res.status(201).json(cart);
  } catch (error) {
    next(error);
  }
};

// UPDATE CART
const updateCart = async (req, res, next) => {
  try {
    const cart = await Cart.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!cart) {
      res.status(404);
      throw new Error("Cart not found");
    }

    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
};

// DELETE CART
const deleteCart = async (req, res, next) => {
  try {
    const cart = await Cart.findByIdAndDelete(req.params.id);

    if (!cart) {
      res.status(404);
      throw new Error("Cart not found");
    }

    res.status(200).json({
      success: true,
      message: "Cart deleted successfully",
      cart,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCarts,
  createCart,
  updateCart,
  deleteCart,
};