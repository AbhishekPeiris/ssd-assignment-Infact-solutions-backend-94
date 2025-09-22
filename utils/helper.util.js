const jwt = require("jsonwebtoken");

exports.createToken = (user) => {
  return jwt.sign({ _id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
};
