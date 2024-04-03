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
exports.updateImageAccountUrl = void 0;
const libs_1 = require("../../libs");
const account_1 = __importDefault(require("../../schemas/account"));
const updateImageAccountUrl = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const { url } = req.body;
    const data = yield account_1.default.findOne({ "auth.id": (_a = req === null || req === void 0 ? void 0 : req.user) === null || _a === void 0 ? void 0 : _a.id });
    yield (0, libs_1.deleteImage)((_b = data === null || data === void 0 ? void 0 : data.image) === null || _b === void 0 ? void 0 : _b.id);
    yield account_1.default.findByIdAndUpdate(data === null || data === void 0 ? void 0 : data._id, {
        image: {
            url,
            id: "@avatar-mart",
        },
    }, { new: true });
    return res.json({
        message: "Your avatar has been updated",
        status: 200,
    });
});
exports.updateImageAccountUrl = updateImageAccountUrl;
