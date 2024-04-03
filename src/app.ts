import express from "express";
// import cors, { CorsOptions } from "cors";
import fileupload from "express-fileupload";
import cookieParser from "cookie-parser";
import { account } from "./routes";
import { verifyToken } from "./middleware/token";

const app = express();
const fileuploadJson = {
  useTempFiles: true,
  tempFileDir: "./photos",
};
// const corsJson: CorsOptions = {
//   origin: ["http://localhost:3000", "https://mart-api-account.onrender.com"],
//   methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
//   credentials: true,
// };

// app.use(cors(corsJson));
app.use(function (_req, res, next) {
  res.header("Access-Control-Allow-Origin", "http://localhost:3000");
  res.header("Access-Control-Allow-Credentials", "true");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  next();
});
app.use(express.json());
app.use(cookieParser());
app.use(fileupload(fileuploadJson));
app.use(verifyToken);
app.use("/api/account/v2", account);

export default app;
