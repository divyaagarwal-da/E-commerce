const express = require("express");
const router = express.Router();
const productSchema = require('../models/product-model');
const isloggedin = require("../middlewares/isLoggedin");
const productModel = require("../models/product-model");
const userModel = require("../models/user-model")
const isLoggedin = require("../middlewares/isLoggedin");

router.get("/", (req, res) => {
    let error = req.flash("error");
    let message = req.flash("message");
    res.render("index", {error, message, loggedin: false});
});

router.get("/shop", isLoggedin,  async (req, res) => {
    let product = await productModel.find();
    let success = req.flash("success");
    res.render("shop", { product, success });
});

router.get("/cart", isLoggedin,  async (req, res) => {
    let user = await userModel
        .findOne({email:req.user.email})
        .populate("cart.productid");

    user.cart = user.cart.filter(item => item.productid != null)

    const totalprice = user.cart.reduce((total, item) => {
        return total + Number(item.productid.price) * item.quantity;
    }, 0);

    const totaldiscount = user.cart.reduce((total, item) => {
        return total + Number(item.productid.discount) * item.quantity;
    }, 0);

    const bill = user.cart.reduce((total, item) => {
        return total + (Number(item.productid.price) - Number(item.productid.discount)) * item.quantity;
    }, 20);

    let order = req.flash("order");

    res.render("cart", { user, bill, totalprice, totaldiscount, order });
});

// Increase quantity
router.get("/cart/increase/:productid", isLoggedin, async (req, res) => {
    let user = await userModel.findOne({ email: req.user.email });
    let item = user.cart.find(
        item => item.productid.toString() === req.params.productid
    );
    if(item) item.quantity += 1;
    
    await user.save();
    res.redirect("/cart");
});

// Decrease quantity
router.get("/cart/decrease/:productid", isLoggedin, async (req, res) => {
    let user = await userModel.findOne({ email: req.user.email });
    let itemIndex = user.cart.findIndex(
        item => item.productid.toString() === req.params.productid
    );
    if(user.cart[itemIndex].quantity > 1){
        user.cart[itemIndex].quantity -= 1;
    } else {
        user.cart.splice(itemIndex, 1); // remove if quantity reaches 0
    }
    await user.save();
    res.redirect("/cart");
});

router.get("/addtocart/:productid", isLoggedin,  async (req, res) => {
    let user = await userModel.findOne({email :req.user.email});

    let existingItem = user.cart.find(
        item => item.productid.toString() === req.params.productid
    );

    if(existingItem) {
        existingItem.quantity += 1;
    } else {
    user.cart.push({productid: req.params.productid, quantity: 1});
    }

    await user.save();
    req.flash("success", "Added to cart");
    res.redirect("/shop");
});

router.get("/logout", isLoggedin, (req, res) => {
    res.render("shop");
});

router.post("/order", isLoggedin, (req, res) => {
    req.flash("order", "Order Placed.");
    res.redirect("/cart");
})


module.exports = router;