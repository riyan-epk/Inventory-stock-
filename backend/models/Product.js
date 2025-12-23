const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  supplier: { type: mongoose.Schema.Types.ObjectId, ref: "Supplier" },
  stock: { type: Number, default: 0 },
  lowStockLimit: { type: Number, default: 5 }
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
