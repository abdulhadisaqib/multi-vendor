import type { Request, Response, NextFunction } from "express";
import { Router } from "express";
// import path from "path";
// import jwt from "jsonwebtoken";
import User from "../model/user.js";
import upload from "../multer.js";
import ErrorHandler from "../utils/errorHandler.js";
import { unlink } from "node:fs/promises";

const router = Router();

router.post(
  "/create-user",
  upload.single("file"),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      // name, email, and password are any typed
      const { name, email, password } = req.body;
      const userEmail = await User.findOne({ email });

      if (userEmail) {
        // if the user already exists, delete the uploaded avatar file
        if (req.file) {
          unlink(req.file.path).catch((err) => {
            console.error("Error deleting file:", err);
          });
        }
        return next(new ErrorHandler("User already exists", 400));
      }

      if (!req.file) {
        return next(new ErrorHandler("Please upload an avatar", 400));
      }

      const user = {
        name: name,
        email: email,
        password: password,
        avatar: req.file.filename,
      };

      const newUser = await User.create(user);
      res.status(201).json({
        success: true,
        user: newUser,
      });
    } catch (e) {
      // let error middleware handle the error without exposing details
      return next(e);
    }
  },
);

export default router;
