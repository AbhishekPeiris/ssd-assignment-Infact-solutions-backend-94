const mongoose = require("mongoose");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const customerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  add1: {
    type: String,
    required: true,
    trim: true,
  },
  add2: {
    type: String,
    trim: true,
  },
  city: {
    type: String,
    trim: true,
  },
  area: {
    type: String,
    trim: true,
  },
  pscode: {
    type: String,
    trim: true,
  },
  country: {
    type: String,
    trim: true,
  },
  phone: {
    type: String,
    required: true,
    maxlength: 13,
    trim: true,
    validate(value) {
      if (!validator.isMobilePhone(value)) {
        throw new Error("Please enter valid mobile number");
      }
    },
  },
  DOB: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    validate(value) {
      if (!validator.isEmail(value)) {
        throw new Error("Please enter valid email address");
      }
    },
  },
  pwd: {
    type: String,
    required: true,
    trim: true,
  },
    tryCount: {
    type: Number,
    default: 0,
  },
  role: {
    type: String,
    default: "Customer",
  },
  imageUrl: {
    type: String,
  },

  wishList: [{
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "products"
    },
    productName: {
      type: String,
      require: true
    },
    productPrice: {
      type: String,
      required: true
    },
    coverImage: {
      type: String,
      required: false
    },
  }],

  cart: [{
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "products"
    },
    productname: {
      type: String,
      require: true
    },
    productPrice: {
      type: Number,
      required: true
    },
    quantity: {
      type: Number,
      required: true
    },
    productImage: {
      type: String,
      required: false
    },
    totalPrice: {
      type: Number,
      required: true
    }
  }],

  // tokens: [
  //   {
  //     token: {
  //       type: String,
  //       required: true,
  //     },
  //   },
  // ],
});



const customer = mongoose.model("customers", customerSchema);

module.exports = customer;
