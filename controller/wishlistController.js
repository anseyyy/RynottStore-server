const Wishlist = require("../models/wishlistModel");

exports.addToWishlist = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    let wishlist = await Wishlist.findOne({ user: userId });
    if (!wishlist) {
      wishlist = new Wishlist({ user: userId, items: [] });
    }

 
    const exists = wishlist.items.find(item => item.product.toString() === productId);
    if (exists) {
      return res.status(400).json({ success: false, message: "Product already in wishlist" });
    }

    wishlist.items.push({ product: productId });
    await wishlist.save();

    res.status(200).json({ success: true, data: wishlist });
  } catch (error) {
    console.error("Add to wishlist error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};


exports.removeFromWishlist = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const wishlist = await Wishlist.findOne({ user: userId });
    if (!wishlist) return res.status(404).json({ success: false, message: "Wishlist not found" });

    wishlist.items = wishlist.items.filter(item => item.product.toString() !== productId);
    await wishlist.save();

    res.status(200).json({ success: true, data: wishlist });
  } catch (error) {
    console.error("Remove wishlist error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getWishlist = async (req, res) => {
  try {
    const { userId } = req.params;
    const wishlist = await Wishlist.findOne({ user: userId }).populate("items.product");
    if (!wishlist) return res.status(404).json({ success: false, message: "Wishlist not found" });

    res.status(200).json({ success: true, data: wishlist });
  } catch (error) {
    console.error("Get wishlist error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};