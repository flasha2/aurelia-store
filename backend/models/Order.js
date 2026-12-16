const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product"
    },
    name: {
      type: String,
      required: true
    },
    qty: {
      type: Number,
      required: true,
      min: 1
    },
    lineTotal: {
      type: Number,
      required: true,
      min: 0
    }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderCode: {
      type: String,
      required: true,
      unique: true
    },
    customerName: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true
    },
    customerEmail: {
      type: String,
      required: [true, "Customer email is required"],
      trim: true
    },
    address: {
      type: String,
      required: [true, "Shipping address is required"],
      trim: true
    },
    payment: {
      type: String,
      required: [true, "Payment method is required"],
      enum: ["Credit / Debit Card", "Cash on Delivery"],
      default: "Credit / Debit Card"
    },
    itemsCount: {
      type: Number,
      required: true,
      min: 1
    },
    itemsList: {
      type: [orderItemSchema],
      required: true,
      validate: [(v) => v.length > 0, "Order must contain at least one item"]
    },
    total: {
      type: Number,
      required: [true, "Total amount is required"],
      min: 0
    },
    status: {
      type: String,
      default: "Confirmed (Guest)"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
