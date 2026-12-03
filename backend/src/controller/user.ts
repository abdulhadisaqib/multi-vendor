import type { Request, Response, NextFunction } from "express";
import { Router } from "express";
// import path from "path";
// import jwt from "jsonwebtoken";
// import { unlink } from "node:fs/promises";
import jwt from "jsonwebtoken";
import type { ZodError } from "zod";

// file imports
import User from "../model/user.js";
import upload from "../multer.js";
import ErrorHandler from "../utils/errorHandler.js";
import sendMail from "../utils/sendMail.js";
import sendToken from "../utils/jwtToken.js";
import { isAuthenticated } from "../middleware/auth.js";
import {
  activationPayloadSchema,
  activationRequestSchema,
  loginSchema,
  userCredentialsSchema,
  type UserPayload,
} from "../schemas/user.schema.js";

// function for forwarding validation errors
const forwardValidationError = (error: ZodError, next: NextFunction) => {
  const message = error.issues.map((issue) => issue.message).join(", ");
  return next(new ErrorHandler(message, 400));
};

//create activation token
const createActivationToken = (user: UserPayload) => {
  const activationSecret = process.env.ACTIVATION_SECRET;
  if (!activationSecret) {
    throw new Error(
      "ACTIVATION_SECRET is not defined in environment variables",
    );
  }
  return jwt.sign(user, activationSecret, {
    expiresIn: "5m",
  });
};

const router = Router();

// create user
router.post(
  "/create-user",
  upload.none(),
  // upload.single("file"),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsedBody = userCredentialsSchema.safeParse(req.body);
      if (!parsedBody.success) {
        return forwardValidationError(parsedBody.error, next);
      }

      const { name, email, password } = parsedBody.data;
      const userEmail = await User.findOne({ email });

      if (userEmail) {
        // if the user already exists, delete the uploaded avatar file
        // if (req.file) {
        //   unlink(req.file.path).catch((err) => {
        //     console.error("Error deleting file:", err);
        //   });
        // }
        return next(new ErrorHandler("User already exists", 400));
      }

      // if (!req.file) {
      //   return next(new ErrorHandler("Please upload an avatar", 400));
      // }

      const user = {
        name: name,
        email: email,
        password: password,
        // avatar: req.file.filename,
      };

      const activationToken = createActivationToken(user);
      const activationUrl = `http://localhost:5173/activation/${activationToken}`;

      try {
        await sendMail({
          mail: user.email,
          subject: "Activate your account",
          message: `Hello ${user.name}, please click on the link to activate your account: ${activationUrl}`,
        });

        res.status(201).json({
          success: true,
          message: `Please check your email:- ${user.email} to confirm your account`,
        });
      } catch (e) {
        const message = e instanceof Error ? e.message : String(e);
        return next(new ErrorHandler(message, 500));
      }
    } catch (e) {
      // let error middleware handle the error
      return next(e);
    }
  },
);

// activate user
router.post(
  "/activation",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsedRequest = activationRequestSchema.safeParse(req.body);
      if (!parsedRequest.success) {
        return forwardValidationError(parsedRequest.error, next);
      }

      const { activation_token } = parsedRequest.data;

      if (!process.env.ACTIVATION_SECRET) {
        return next(
          new ErrorHandler(
            "ACTIVATION_SECRET is not defined in environment variables",
            500,
          ),
        );
      }

      const newUser = jwt.verify(
        activation_token,
        process.env.ACTIVATION_SECRET,
      );

      const parsedPayload = activationPayloadSchema.safeParse(newUser);
      if (!parsedPayload.success) {
        return next(new ErrorHandler("Invalid activation token", 400));
      }

      const {
        name,
        email,
        password,
        // avatar
      } = parsedPayload.data;
      const userEmail = await User.findOne({ email });

      if (userEmail) {
        console.log("account already created");
        return next(new ErrorHandler("User Already Exists", 400));
      }

      let createdUser = await User.create({
        name,
        email,
        password,
        // avatar,
      });

      sendToken(createdUser, 201, res);
    } catch (e) {
      return next(e);
    }
  },
);

// login
router.post(
  "/login-user",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsedRequest = loginSchema.safeParse(req.body);
      if (!parsedRequest.success) {
        return forwardValidationError(parsedRequest.error, next);
      }
      const { email, password } = parsedRequest.data;

      const user = await User.findOne({ email }).select("+password");
      if (!user) {
        return next(new ErrorHandler("User does not exists", 400));
      }

      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        return next(new ErrorHandler("Invalid Credentials!", 400));
      }

      sendToken(user, 200, res);
    } catch (e) {
      return next(e);
    }
  },
);

// loadUser
router.get(
  "/getuser",
  isAuthenticated,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        return next(new ErrorHandler("User doesn't exists", 400));
      }

      res.status(200).json({
        success: true,
        user: req.user,
      });
    } catch (e) {
      return next(e);
    }
  },
);

export default router;
