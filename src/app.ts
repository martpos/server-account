import express from "express";
import cors, { CorsOptions } from "cors";
import fileupload from "express-fileupload";
import cookieParser from "cookie-parser";
import { account } from "./routes";
import { VerifyJwtToken } from "./middleware/token";
import "../types";

const app = express();
const fileuploadJson = {
  useTempFiles: true,
  tempFileDir: "./photos",
};
const corsJson: CorsOptions = {
  origin: ["http://localhost:3000", "https://accounts.mart.lat", "https://pos.mart.lat"],
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
   allowedHeaders: [
      "X-ACCESS_TOKEN",
      "Access-Control-Allow-Origin",
      "Authorization",
      "Origin",
      "x-requested-with",
      "Content-Type",
      "Content-Range",
      "Content-Disposition",
      "Content-Description",
      "mart-auth.token",
      "mart_client_id",
      "account_mid",
      "mart.exchange_token",
      "mart-exchange-token",
      "mart_secret_key",
      "mart_client_id",
      "account_mid",
      "scope",
      "exchange_token",
    ],
};

app.use(cors(corsJson));
app.use(express.json());
app.use(cookieParser());
app.use(fileupload(fileuploadJson));
app.use(VerifyJwtToken);
app.use("/api/account/v2", account);

export default app;
