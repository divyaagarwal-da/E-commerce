const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owner-model");

if(process.env.NODE_ENV === "development") {
    router.post("/create", async (req, res) => {
        let{fullname, email, password} = req.body;
        let owners = await ownerModel.find();
        if(owners.length > 0) {
            return res.send("You dont have permission to create more than one owner");
        } else {
        

        let createdOwner = await ownerModel.create({
            fullname: String,
            email: String,
            password: String,
        })

        res.status(201).send(createdOwner);
    }
 });
};

router.get("/admin", (req, res) => {
    let success = req.flash("success");
    res.render("owner", {success});
});


module.exports = router;