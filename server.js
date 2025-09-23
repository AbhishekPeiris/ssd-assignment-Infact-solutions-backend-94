const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();
const passport = require("passport");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const mongoSanitize = require("express-mongo-sanitize");
const xss = require("xss-clean");
const helmet = require("helmet");

require("./utils/auth.config");

// ✅ Use PORT from .env, fallback to 8070
const PORT = process.env.PORT || 8070;

const app = express();

// Body parser
app.use(bodyParser.json({ limit: "50mb" }));
app.use(
  bodyParser.urlencoded({
    limit: "50mb",
    extended: true,
    parameterLimit: 50000,
  })
);

// Sanitize data
app.use(
  mongoSanitize({
    replaceWith: "_",
    allowDots: true,
  })
);

// Prevent XSS attacks
app.use(xss());

// Use Helmet
app.use(helmet());

// CORS
const corsOptions = {
  origin: "http://localhost:3000",
  credentials: true,
};
app.use(cors(corsOptions));

// Cookie parser
app.use(cookieParser());

// Session
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
      httpOnly: true,
      maxAge: 3600000, // 1 hour
    },
  })
);

// Passport.js
app.use(passport.initialize());
app.use(passport.session());

// MongoDB connection
const URL = process.env.MONGODB_URL;
process.env.SUPPRESS_NO_CONFIG_WARNING = "y";

mongoose.connect(URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const connection = mongoose.connection;
connection.once("open", () => {
  console.log("Mongodb connection success!!!");
});

// Routes
const customerRouter = require("./routes/DH_routes/customer");
const adminRouter = require("./routes/NT_routes/admin");
const discountRouter = require("./routes/NT_routes/discount");
const productRoutes = require("./routes/SS_routes/products");
const deliveryRoutes = require("./routes/RD_routes/deliverys");
const hRoutes = require("./routes/RD_routes/HOrders");
const orderRoutes = require("./routes/ND_routes/Order");
const cartRoutes = require("./routes/ND_routes/Cart");
const purchasehistoryRoutes = require("./routes/DH_routes/purchasehistory.route");
const requestRoutes = require("./routes/IS_routes/requests");
const wishListRoute = require("./routes/DH_routes/wishlist");
const feedbackRoutes = require("./routes/AA_routes/feedbacks");
const chartroutes = require("./routes/AA_routes/admin_dashboard.route");
const adRoutes = require("./routes/RS_routes/ads");
const AuthRouter = require("./routes/DH_routes/auth.routes");

// PDF routes
const discountPDFRoutes = require("./routes/PDF_Generator/discount_report");
const productPDFRoutes = require("./routes/PDF_Generator/products-report");
const deliverypdfRoutes = require("./routes/PDF_Generator/deliverys_report");
const requestPDFRoutes = require("./routes/PDF_Generator/request_report");
const wishlistPDFRoutes = require("./routes/PDF_Generator/wishlist_report");
const feedbackPDFRoutes = require("./routes/PDF_Generator/feedback_report");
const AdsPDFRoutes = require("./routes/PDF_Generator/ads_report");

app.use(discountPDFRoutes);
app.use(productPDFRoutes);
app.use(deliverypdfRoutes);
app.use(requestPDFRoutes);
app.use(wishlistPDFRoutes);
app.use(feedbackPDFRoutes);
app.use(AdsPDFRoutes);

// Register routes
app.use("/customer", customerRouter);
app.use("/admin", adminRouter);
app.use("/discount", discountRouter);
app.use("/products", productRoutes);
app.use("/deliverys", deliveryRoutes);
app.use("/order", orderRoutes);
app.use("/HOrders", hRoutes);
app.use("/cart", cartRoutes);
app.use("/purchasehistory", purchasehistoryRoutes);
app.use("/requests", requestRoutes);
app.use("/wishlist", wishListRoute);
app.use("/feedbacks", feedbackRoutes);
app.use("/admin", chartroutes);
app.use("/ads", adRoutes);
app.use("/auth", AuthRouter);

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on port: ${PORT}`);
});
