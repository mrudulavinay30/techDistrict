const router = require("express").Router();
const User = require("../models/User");
const { verifyToken } = require("./verifyToken");

// Add to Cart
router.post("/", verifyToken, async (req, res) => {
    const { productId, quantity } = req.body;
    const userId = req.user.id;

    try {
        const user = await User.findById(userId);
        const itemIndex = user.cart.findIndex((p) => p.product == productId);

        if (itemIndex > -1) {
            let productItem = user.cart[itemIndex];
            productItem.quantity += quantity;
            user.cart[itemIndex] = productItem;
        } else {
            user.cart.push({ product: productId, quantity });
        }
        await user.save();
        res.status(200).json(user.cart);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Get Cart
router.get("/", verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate("cart.product");
        res.status(200).json(user.cart);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Delete from Cart
router.delete("/:productId", verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        user.cart = user.cart.filter((item) => item.product != req.params.productId);
        await user.save();
        res.status(200).json(user.cart);
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
