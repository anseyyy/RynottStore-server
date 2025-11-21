const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",   
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: [1, "Quantity can’t be less than 1"],
    default: 1,
  },
  price: {
    type: Number,
    required: true,
  }
});

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",   
    required: true,
  },
  items: [cartItemSchema],
  totalPrice: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    enum: ["active", "ordered", "cancelled"],
    default: "active",
  }
}, { timestamps: true });

module.exports = mongoose.model("Cart", cartSchema);