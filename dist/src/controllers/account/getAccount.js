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
const id_1 = require("@mart-dev/id");
const getAccount = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const { jwt } = req.body;
        const data = yield account_1.default.findOne({ "auth.id": req.auth.id });
        const generated_id = (0, uuid_1.v4)();
        if (data === null) {
            const newAccount = new account_1.default({
                id: generated_id,
                name: "User_" + (0, id_1.mid)({ prefix: "", length: 10, charactersSet: "numbers" }),
                username: generated_id,
                image: {
                    url: utilities_1.not_image,
                    id: "@mart no image",
                },
                auth: {
                    id: req.auth.id,
                    account: "mart",
                },
            });
            yield newAccount.save();
            return res.json({
                status: 204,
                message: "Account saved successfully",
            });
        }
        if (jwt) {
            return res.json({
                account: {
                    name: data.name,
                    image: (_a = data.image) === null || _a === void 0 ? void 0 : _a.url,
                },
                status: 204,
                message: "Information found successfully",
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
