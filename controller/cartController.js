const Cart = require("../models/cartModel");
const Product = require("../models/productModel");


exports.addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

   
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

  
    let cart = await Cart.findOne({ user: userId, status: "active" });

    if (!cart) {
      cart = new Cart({ user: userId, items: [], totalPrice: 0 });
    }

   
    const existingItem = cart.items.find(item => item.product.toString() === productId);

    if (existingItem) {
      existingItem.quantity += quantity;
      existingItem.price = product.price * existingItem.quantity;
    } else {
      cart.items.push({
        product: productId,
        quantity,
        price: product.price * quantity
      });
    }

    cart.totalPrice = cart.items.reduce((sum, item) => sum + item.price, 0);

    await cart.save();
    res.status(200).json({ success: true, data: cart });
  } catch (error) {
    console.error("Add to cart error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const cart = await Cart.findOne({ user: userId, status: "active" });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    cart.items = cart.items.filter(item => item.product.toString() !== productId);
    cart.totalPrice = cart.items.reduce((sum, item) => sum + item.price, 0);

    await cart.save();
    res.status(200).json({ success: true, data: cart });
  } catch (error) {
    console.error("Remove from cart error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateQuantity = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    const cart = await Cart.findOne({ user: userId, status: "active" });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    const item = cart.items.find(item => item.product.toString() === productId);
    if (!item) return res.status(404).json({ success: false, message: "Item not found in cart" });

    item.quantity = quantity;
    item.price = item.quantity * (await Product.findById(productId)).price;

    cart.totalPrice = cart.items.reduce((sum, item) => sum + item.price, 0);

    await cart.save();
    res.status(200).json({ success: true, data: cart });
  } catch (error) {
    console.error("Update quantity error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getCart = async (req, res) => {
  try {
    const { userId } = req.params;
    const cart = await Cart.findOne({ user: userId, status: "active" }).populate("items.product");
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    res.status(200).json({ success: true, data: cart });
  } catch (error) {
    console.error("Get cart error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};


exports.checkout = async (req, res) => {
  try {
    const { userId } = req.body;
    const cart = await Cart.findOne({ user: userId, status: "active" });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    cart.status = "ordered";
    await cart.save();

    res.status(200).json({ success: true, message: "Checkout successful", data: cart });
  } catch (error) {
    console.error("Checkout error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};