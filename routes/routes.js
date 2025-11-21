const express = require ('express')
const router = express.Router()
const { UserData , loginUser } = require('../controller/userController')
const {createProduct,getProducts,deleteProduct,updateProduct} = require('../controller/productController')
const{addToCart,removeFromCart,updateQuantity,getCart,checkout}= require('../controller/cartController')
const { addToWishlist, removeFromWishlist, getWishlist } = require("../controller/wishlistController");





router.post('/register', UserData)
router.post('/login', loginUser);


router.post('/products', createProduct);
router.get('/getproducts', getProducts);
router.delete("/products/:id", deleteProduct);
router.patch('/products/:id', updateProduct);



router.post("/cart/add", addToCart);
router.post("/cart/remove", removeFromCart);
router.put("/cart/update", updateQuantity);
router.get("/cart/:userId", getCart);
router.post("/cart/checkout", checkout);



router.post("/wishlist/add", addToWishlist);
router.post("/wishlist/remove", removeFromWishlist);
router.get("/wishlist/:userId", getWishlist);








module.exports = router