import type { Response } from "express";

interface userPayload {
  name: string;
  email: string;
  // avatar: string;
  getJwtToken: () => string;
}

const sendToken = (user: userPayload, statusCode: number, res: Response) => {
  const token = user.getJwtToken();

  //options for Cookies
  const options = {
    expires: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    httpOnly: true,
    // sameSite: "None",
    // secure: true,
    // path: "/",
  };

  res.status(statusCode).cookie("token", token, options).json({
    success: true,
    user,
    token,
  });
};

export default sendToken;
