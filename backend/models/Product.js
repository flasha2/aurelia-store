const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: ["Furniture", "Lighting", "Decor", "Textiles"],
      trim: true
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price must be positive"]
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 0,
      max: 5
    },
    tag: {
      type: String,
      default: "Featured",
      trim: true
    },
    material: {
      type: String,
      required: [true, "Material is required"],
      trim: true
    },
    dimensions: {
      type: String,
      required: [true, "Dimensions are required"],
      trim: true
    },
    leadTime: {
      type: String,
      default: "3–5 Business Days",
      trim: true
    },
    image: {
      type: String,
      required: [true, "Image URL is required"],
      trim: true
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
