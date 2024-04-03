"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
// import cors, { CorsOptions } from "cors";
const express_fileupload_1 = __importDefault(require("express-fileupload"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const routes_1 = require("./routes");
const token_1 = require("./middleware/token");
const app = (0, express_1.default)();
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
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
app.use((0, express_fileupload_1.default)(fileuploadJson));
app.use(token_1.verifyToken);
app.use("/api/account/v2", routes_1.account);
exports.default = app;
