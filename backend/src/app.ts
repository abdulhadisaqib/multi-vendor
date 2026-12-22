import express from "express";
import dotenv from "dotenv";
import path from "node:path";
import ErrorHandler from "./middleware/error.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/", express.static("backend/uploads"));
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

// routes
import user from "./controller/user.js";
import shop from "./controller/shop.js";

app.use("/api/v2/user", user);
app.use("/api/v2/shop", shop);

if (process.env.NODE_ENV !== "PRODUCTION") {
  dotenv.config({
    path: path.resolve(import.meta.dirname, "../.env"),
  });
}

// error handling
app.use(ErrorHandler);

export default app;
