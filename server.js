require("dotenv").config();

const express = require("express");
const connectDB = require("./db/connect");

const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");

const errorHandler = require("./middleware/errorMiddleware");

const app = express();

connectDB();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.use("/products", productRoutes);

app.use("/carts", cartRoutes);

// Error Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});