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
exports.updateAccount = void 0;
const account_1 = __importDefault(require("../../schemas/account"));
const updateAccount = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c;
    try {
        const { name, last_name, username, person, country, email } = req.body;
        if (username) {
            const usernameFound = yield account_1.default.findOne({ username });
            if (usernameFound && ((_a = usernameFound === null || usernameFound === void 0 ? void 0 : usernameFound.auth) === null || _a === void 0 ? void 0 : _a.id) !== ((_b = req.user) === null || _b === void 0 ? void 0 : _b.id)) {
                return res.json({
                    message: "Username not available",
                    status: 409,
                });
            }
        }
        const dataUpdated = {
            name,
            last_name,
            username,
            person,
            country,
            email,
        };
        const updatedAccount = yield account_1.default.findOneAndUpdate({ "auth.id": (_c = req.user) === null || _c === void 0 ? void 0 : _c.id }, dataUpdated, { new: true });
        if (!updatedAccount) {
            return res.json({
                message: "Account not found",
                status: 404,
            });
        }
        return res.json({
            message: "Your information has been updated",
            status: 200,
        });
    }
    catch (error) {
        return res.status(500).json({
            status: 500,
            message: "Internal server error",
        });
    }
});
exports.updateAccount = updateAccount;
