const jwt = require("jsonwebtoken");

const generatetoken = (user) => {
    
    return jwt.sign({email:user.email, id: user._id}, process.env.JWT_KEY);
};

module.exports.jsontoken = generatetoken; 