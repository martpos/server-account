"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const express_fileupload_1 = __importDefault(require("express-fileupload"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const routes_1 = require("./routes");
const token_1 = require("./middleware/token");
const app = (0, express_1.default)();
const fileuploadJson = {
    useTempFiles: true,
    tempFileDir: "./photos",
};
const corsJson = {
    origin: ["http://localhost:3000", "https://mart-api-account.onrender.com"],
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    credentials: true,
    allowedHeaders: ["Authorization", "Content-Type", "Content-Length"],
    exposedHeaders: ["Content-Range", "X-Content-Range"],
};
app.use((0, cors_1.default)(corsJson));
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
app.use((0, express_fileupload_1.default)(fileuploadJson));
app.use(token_1.verifyToken);
app.use("/api/account/v2", routes_1.account);
exports.default = app;
