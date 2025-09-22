const jwt = require("jsonwebtoken");
const customer = require("../../models/DH_models/customer");

const auth = async (req, res, next) => {
  try {
    // Try to get token from cookie
    let token = req.cookies.computer;

    // If not found in cookie, check Authorization header
    if (!token && req.header("Authorization")) {
      const authHeader = req.header("Authorization");
      if (authHeader.startsWith("Bearer ")) {
        token = authHeader.split(" ")[1];
      }
    }

    if (!token) {
      throw new Error("jwt must be provided");
    }

    // ⚠️ use process.env.JWT_SECRET, not hardcoded "jwtSecret"
    const decode = jwt.verify(token, process.env.JWT_SECRET);

    const Cus = await customer.findOne({ _id: decode._id });

    if (!Cus) {
      throw new Error("Your not authorized to access this resource!");
    }

    if (Cus.role !== "Customer") {
      throw new Error("Your not authorized to access this resource!");
    }

    req.token = token;
    req.Cus = Cus;
    next();
  } catch (error) {
    res.status(401).send({ message: error.message });
    console.log("Error in auth.js middleware ", error.message);
  }
};

module.exports = auth;
