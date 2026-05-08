const express = require("express");
const router = express.Router();
const productSchema = require('../models/product-model');
const isloggedin = require("../middlewares/isLoggedin");
const productModel = require("../models/product-model");

router.get("/", (req, res) => {
    let error = req.flash("error");
    let message = req.flash("message");
    res.render("index", {error, message, loggedin: false});
});

router.get("/shop",  async (req, res) => {
    let product = await productModel.find();
    res.render("shop", { product });
});

module.exports = router;