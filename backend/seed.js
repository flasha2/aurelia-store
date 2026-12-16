require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");
const Order = require("./models/Order");
const { productsData } = require("./data");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/aurelia_db";

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB:", MONGODB_URI);

    await Product.deleteMany({});
    const insertedProducts = await Product.insertMany(productsData);
    console.log(`Seeded ${insertedProducts.length} products successfully.`);

    const existingOrders = await Order.countDocuments();
    if (existingOrders === 0 && insertedProducts.length >= 2) {
      await Order.create({
        orderCode: "AUR-2026-101",
        customerName: "Nadia Mansour",
        customerEmail: "nadia.mansour@example.com",
        address: "14 Fouad Street, Alexandria, Egypt",
        payment: "Credit / Debit Card",
        itemsCount: 2,
        itemsList: [
          {
            productId: insertedProducts[0]._id,
            name: insertedProducts[0].name,
            qty: 1,
            lineTotal: insertedProducts[0].price
          },
          {
            productId: insertedProducts[1]._id,
            name: insertedProducts[1].name,
            qty: 1,
            lineTotal: insertedProducts[1].price
          }
        ],
        total: insertedProducts[0].price + insertedProducts[1].price,
        status: "Confirmed (Guest)"
      });
      console.log("Seeded 1 sample guest order.");
    }

    await mongoose.disconnect();
    console.log("Database seeding complete.");
    process.exit(0);
  } catch (err) {
    console.error("Error seeding database:", err);
    process.exit(1);
  }
}

seedDatabase();
