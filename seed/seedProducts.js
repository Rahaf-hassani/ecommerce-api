const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = require("../db/connect");
const Product = require("../models/Product");

const products = [
  {
    name: "Laptop",
    price: 50000,
    category: "Electronics",
    stock: 10,
  },
  {
    name: "Mouse",
    price: 500,
    category: "Accessories",
    stock: 30,
  },
  {
    name: "Keyboard",
    price: 1200,
    category: "Accessories",
    stock: 15,
  },
];

const seedProducts = async () => {
  try {
    await connectDB();

    await Product.deleteMany();

    await Product.insertMany(products);

    console.log("Products Seeded Successfully");

    mongoose.connection.close();
  } catch (error) {
    console.log(error);
  }
};

seedProducts();