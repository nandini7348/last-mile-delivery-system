const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

// Test Route
app.get("/", (req, res) => {
  res.send("Last Mile Delivery API Running...");
});

module.exports = app;