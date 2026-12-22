import type { UserDocument } from "../model/user.js";
import type { ShopDocument } from "../model/shop.js";

declare global {
  namespace Express {
    interface Request {
      user?: UserDocument;
      seller?: ShopDocument;
    }
  }
}

export {};
