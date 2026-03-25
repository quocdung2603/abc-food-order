import express from "express";
import { connectDB } from "./libs/db.js";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import { v2 as cloudinary } from "cloudinary";

import { protectedRoute } from "./middlewares/authMiddleware.js";
import authRoute from "./routes/authRoute.js";
import foodTypeRoute from "./routes/foodTypeRoute.js";
import foodRoute from "./routes/foodRoute.js";
import orderRoute from "./routes/orderRoute.js";
import userRoute from './routes/userRoute.js';

dotenv.config();

const PORT = process.env.PORT | 5001;

const app = express();

//middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: [process.env.CLIENT_URL_ADMIN, process.env.CLIENT_URL_CASHIER, process.env.CLIENT_URL_CUSTOMER ], credentials: true }));

// Configuration Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET, // Click 'View API Keys' above to copy your API secret
});

//public route
app.use("/api/auth", authRoute);

//private route
app.use(protectedRoute);
app.use("/api/food-type", foodTypeRoute);
app.use("/api/food", foodRoute);
app.use("/api/order", orderRoute);
app.use("/api/user", userRoute);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`server bắt đầu trên cổng ${PORT}`);
  });
});
