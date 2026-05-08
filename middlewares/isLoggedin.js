const jwt = require("jsonwebtoken");
const userModel = require("../models/user-model");
require('dotenv').config();

module.exports = async (req, res, next) => {
    if(!req.cookies.token) {
        req.flash("error", "you need to login first");
        return res.redirect("/");
    }
    console.log("token found")

    try {
        let decoded = jwt.verify(req.cookies.token, process.env.JWT_KEY);
        let user = await userModel
            .findOne({email: decoded.email})
            .select("-password");

        req.user = userDB;
        next();

        next();
    } catch(err) {
        req.flash(err.message);
        
    }
};

