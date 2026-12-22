import jwt from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";
import type { ZodError } from "zod";
import { Router } from "express";

// file imports
import Shop from "../model/shop.js";
import upload from "../multer.js";
import ErrorHandler from "../utils/errorHandler.js";
import sendMail from "../utils/sendMail.js";
import {
  shopActivationPayloadSchema,
  shopActivationRequestSchema,
  shopCredentialsSchema,
  shopLoginSchema,
  type ShopPayload,
} from "../schemas/shop.schema.js";
import sendShopToken from "../utils/shopToken.js";
import { isSeller } from "../middleware/auth.js";

// function for forwarding validation errors
const forwardValidationError = (error: ZodError, next: NextFunction) => {
  const message = error.issues.map((issue) => issue.message).join(", ");
  return next(new ErrorHandler(message, 400));
};

// create activation token
const createActivationToken = (shop: ShopPayload) => {
  const activationSecret = process.env.ACTIVATION_SECRET;
  if (!activationSecret) {
    throw new Error(
      "ACTIVATION_SECRET is not defined in environment variables",
    );
  }
  return jwt.sign(shop, activationSecret, {
    expiresIn: "5m",
  });
};

const router = Router();

// create shop
router.post(
  "/create-shop",
  upload.none(),
  //   upload.single("file"),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsedBody = shopCredentialsSchema.safeParse(req.body);
      if (!parsedBody.success) {
        return forwardValidationError(parsedBody.error, next);
      }

      const { shopName, email, password, address, phoneNumber, zipCode } =
        parsedBody.data;
      const existingShop = await Shop.findOne({ email });

      if (existingShop) {
        return next(new ErrorHandler("Shop already exists", 400));
      }

      const shop: ShopPayload = {
        shopName,
        email,
        password,
        address,
        phoneNumber,
        zipCode,
      };

      const activationToken = createActivationToken(shop);
      const activationUrl = `http://localhost:5173/seller/activation/${activationToken}`;

      try {
        await sendMail({
          mail: shop.email,
          subject: "Activate your Shop",
          message: `Hello ${shop.shopName}, please click on the link to activate your shop: ${activationUrl}`,
        });
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        return next(new ErrorHandler(message, 500));
      }

      res.status(201).json({
        success: true,
        message: `Please check your email:- ${shop.email} to confirm your shop`,
      });
    } catch (error) {
      return next(error);
    }
  },
);

// activate shop
router.post(
  "/activation",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsedRequest = shopActivationRequestSchema.safeParse(req.body);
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

      const newShop = jwt.verify(
        activation_token,
        process.env.ACTIVATION_SECRET,
      );

      const parsedPayload = shopActivationPayloadSchema.safeParse(newShop);
      if (!parsedPayload.success) {
        return next(new ErrorHandler("Invalid activation token", 400));
      }

      const {
        shopName,
        email,
        password,
        address,
        phoneNumber,
        zipCode,
        avatar,
      } = parsedPayload.data;
      const existingShop = await Shop.findOne({ email });

      if (existingShop) {
        return next(new ErrorHandler("Shop already exists", 400));
      }

      const createdShop = await Shop.create({
        shopName,
        email,
        password,
        address,
        phoneNumber,
        zipCode,
        avatar,
      });

      sendShopToken(createdShop, 201, res);
    } catch (e) {
      return next(e);
    }
  },
);

// login
router.post(
  "/login-shop",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsedRequest = shopLoginSchema.safeParse(req.body);
      if (!parsedRequest.success) {
        return forwardValidationError(parsedRequest.error, next);
      }
      const { email, password } = parsedRequest.data;

      const shop = await Shop.findOne({ email }).select("+password");
      if (!shop) {
        return next(new ErrorHandler("Shop does not exist", 400));
      }

      const isPasswordValid = await shop.comparePassword(password);
      if (!isPasswordValid) {
        return next(new ErrorHandler("Invalid Credentials!", 400));
      }

      sendShopToken(shop, 200, res);
    } catch (e) {
      return next(e);
    }
  },
);

// load seller
router.get(
  "/getshop",
  isSeller,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.seller) {
        return next(new ErrorHandler("Seller doesn't exists", 400));
      }

      res.status(200).json({
        success: true,
        seller: req.seller,
      });
    } catch (e) {
      return next(e);
    }
  },
);

export default router;
