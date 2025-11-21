const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: {String,},
  category: { type: String, required: true },
  imageUrl:{ String,}
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema, 'products');

module.exports = Product;