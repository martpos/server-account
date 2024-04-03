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
exports.getAccount = void 0;
const account_1 = __importDefault(require("../../schemas/account"));
const utilities_1 = require("../../utilities");
const uuid_1 = require("uuid");
const getAccount = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d, _e;
    try {
        const data = yield account_1.default.findOne({ "auth.id": (_a = req === null || req === void 0 ? void 0 : req.user) === null || _a === void 0 ? void 0 : _a.id });
        const generated_id = (0, uuid_1.v4)();
        if (data === null) {
            const newAccount = new account_1.default({
                id: generated_id,
                name: (_b = req.user) === null || _b === void 0 ? void 0 : _b.name,
                username: generated_id,
                image: {
                    url: utilities_1.not_image,
                    id: "@mart no image",
                },
                auth: {
                    id: (_c = req.user) === null || _c === void 0 ? void 0 : _c.id,
                    account: (_e = (_d = req === null || req === void 0 ? void 0 : req.user) === null || _d === void 0 ? void 0 : _d.account) !== null && _e !== void 0 ? _e : "google",
                },
            });
            yield newAccount.save();
            return res.json({
                status: 204,
                message: "Account saved successfully",
            });
        }
        return res.json({
            account: data,
            status: 204,
            message: "Information found successfully",
        });
    }
    catch (error) {
        return res.json({
            status: 500,
            message: {
                success: null,
                error: error,
            },
        });
    }
});
exports.getAccount = getAccount;
