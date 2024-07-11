"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VerifyJwtToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = require("dotenv");
require("../../types");
(0, dotenv_1.config)();
const VerifyJwtToken = (req, res, next) => {
    try {
        const token = req.headers.authorization;
        const secretKey = process.env.SECRET_KEY_TOKEN;
        if (secretKey === undefined) {
            throw new Error("Secret token not defined");
        }
        if (token === undefined) {
            res
                .status(403)
                .json({ code: 403, message: "Session is required", type: "auth" });
            return;
        }
        jsonwebtoken_1.default.verify(token, secretKey, { algorithms: ["HS256"] }, (err, data) => __awaiter(void 0, void 0, void 0, function* () {
            if (err) {
                return res.status(409).json({
                    code: 409,
                    message: err.message,
                });
            }
            if (data) {
                const jwtData = data;
                req.auth = {
                    id: jwtData.id,
                    email: jwtData.email,
                    status: jwtData.status,
                    blocked: jwtData.blocked,
                };
                next();
            }
            return;
        }));
    }
    catch (error) {
        res.status(401).json({ code: 401, message: "No session auth" });
    }
};
exports.VerifyJwtToken = VerifyJwtToken;
