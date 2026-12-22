import type { Response } from "express";

interface ShopTokenPayload {
  shopName: string;
  email: string;
  getJwtToken: () => string;
}

const sendShopToken = (
  shop: ShopTokenPayload,
  statusCode: number,
  res: Response,
) => {
  const token = shop.getJwtToken();

  //options for Cookies
  const options = {
    expires: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    httpOnly: true,
    // sameSite: "None",
    // secure: true,
    // path: "/",
  };

  res.status(statusCode).cookie("seller_token", token, options).json({
    success: true,
    shop,
    token,
  });
};

export default sendShopToken;
