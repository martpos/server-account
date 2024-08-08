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
  allowedHeaders: "Content-Type,Authorization",
};

app.use(cors(corsJson));
app.use(express.json());
app.use(cookieParser());
app.use(fileupload(fileuploadJson));
app.use(VerifyJwtToken);
app.use("/api/account/v2", account);

export default app;
