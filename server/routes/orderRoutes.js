const express = require("express");
const router = express.Router();

const {
  createOrder,
  getOrders,
  updateOrderStatus,
  assignDeliveryAgent,
} = require("../controllers/orderController");

router.post("/", createOrder);
router.get("/", getOrders);

// TRACKING ROUTES
router.put("/:id/status", updateOrderStatus);
router.put("/:id/assign", assignDeliveryAgent);

module.exports = router;