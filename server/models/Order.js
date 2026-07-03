
const mongoose = require("mongoose");
const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
    },
    pickupLocation: {
      type: String,
      required: true,
    },
    deliveryLocation: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      default: "Pending",
    },
    assignedTo: {
      type: String,
      default: "Not Assigned",
    },
  },
  { timestamps: true }
);



module.exports = mongoose.model("Order", orderSchema);
