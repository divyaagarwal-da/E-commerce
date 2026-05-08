const userModel = require("../models/user-model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { hashPass} = require("../utils/encryptPass");
const { jsontoken } = require("../utils/generateToken");
const flash = require("flash");

const registerUser = async (req, res) => {
    try{
        let {email, password, fullname} = req.body;
        console.log(email, password, fullname);
        let ifuser = await userModel.findOne({email: email});
        if(ifuser) {
            req.flash("message" , "User already exists. Please login");
            return res.redirect("/");
        }
        console.log(password);
        const hashedPass = await hashPass(password);
        
        console.log(hashPass);
        let user = await userModel.create({
            fullname,
            password: hashedPass,
            email,
        });
        const token = jsontoken(user);
        res.cookie("token", token);
        req.flash("message" , "Account created, you can login now");
        res.redirect("/");

    } catch(err) {
        res.send(err.message);
    }
};


const loginUser = async (req, res) => {
    let {email, password} = req.body;

    let user = await userModel.findOne({email: email});
    if (!user) return res.send("Email or Password incorrect");

    bcrypt.compare(password, user.password, (err, result) => {

        if(result){
            let token = jsontoken(user);
            res.cookie("token", token);
            res.send("you can login");
        }
        else res.send("Email or Password incorrect");

    })

};

const logoutUser = (req, res) => {
    res.cookie("token", "");
    res.clearCookie("token").redirect("/");
}

module.exports = {registerUser, loginUser, logoutUser}