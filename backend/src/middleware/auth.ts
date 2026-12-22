import type { Request, Response, NextFunction } from "express";
import ErrorHandler from "../utils/errorHandler.js";
import jwt from "jsonwebtoken";
import User from "../model/user.js";
import Shop from "../model/shop.js";

export const isAuthenticated = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const { token } = req.cookies;

  if (!token) {
    return next(new ErrorHandler("Please login to continue", 401));
  }

  if (!process.env.JWT_SECRET_KEY) {
    return next(
      new ErrorHandler(
        "JWT_SECRET_KEY is not defined in environment variables",
        500,
      ),
    );
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

  if (typeof decoded === "string" || typeof decoded.id !== "string") {
    return next(new ErrorHandler("Invalid authentication token", 401));
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    return next(new ErrorHandler("Please login to continue", 401));
  }

  req.user = user;
  next();
};

export const isSeller = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const { seller_token } = req.cookies;

  if (!seller_token) {
    return next(new ErrorHandler("Please login to continue", 401));
  }

  if (!process.env.JWT_SECRET_KEY) {
    return next(
      new ErrorHandler(
        "JWT_SECRET_KEY is not defined in environment variables",
        500,
      ),
    );
  }

  const decoded = jwt.verify(seller_token, process.env.JWT_SECRET_KEY);

  if (typeof decoded === "string" || typeof decoded.id !== "string") {
    return next(new ErrorHandler("Invalid authentication token", 401));
  }

  const seller = await Shop.findById(decoded.id);
  if (!seller) {
    return next(new ErrorHandler("Please login to continue", 401));
  }

  req.seller = seller;
  next();
};
