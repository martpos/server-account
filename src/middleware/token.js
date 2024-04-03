import { decode } from "next-auth/jwt";
import * as dotenv from "dotenv";

dotenv.config();

export const verifyToken = async (req, res, next) => {
  const token = req.cookies["next-auth.session-token"];
  const secretKey = process.env.SECRET_KEY_TOKEN;
  console.log({ token, secretKey });
  const decoded = await decode({
    token: token,
    secret: secretKey,
  });
  if (decoded === null) {
    res.json({ message: "No session token" });
    return;
  }
  req.user = decoded.user;
  next();
};
