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
exports.updateImageAccount = void 0;
const libs_1 = require("../../libs");
const account_1 = __importDefault(require("../../schemas/account"));
const fs_extra_1 = __importDefault(require("fs-extra"));
const updateImageAccount = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c;
    try {
        const data = yield account_1.default.findOne({ "auth.id": (_a = req === null || req === void 0 ? void 0 : req.user) === null || _a === void 0 ? void 0 : _a.id });
        if (!req.files || !req.files.photo) {
            return res.json({
                message: "Photo is required to change your photo profile",
                status: 200,
            });
        }
        let image = {
            url: "",
            id: "",
        };
        if (req.files.photo) {
            yield (0, libs_1.deleteImage)((_b = data === null || data === void 0 ? void 0 : data.image) === null || _b === void 0 ? void 0 : _b.id);
            const tempFilePath = req.files.photo instanceof Array
                ? req.files.photo[0].tempFilePath
                : req.files.photo.tempFilePath;
            const result = yield (0, libs_1.uploadImage)(tempFilePath);
            yield fs_extra_1.default.remove(tempFilePath);
            image = {
                url: result.secure_url,
                id: result.public_id,
            };
        }
        yield account_1.default.findOneAndUpdate({ "auth.id": (_c = req === null || req === void 0 ? void 0 : req.user) === null || _c === void 0 ? void 0 : _c.id }, { image }, { new: true });
        return res.json({
            message: "Your photo has been uploaded successfully",
            status: 200,
        });
    }
    catch (error) {
        return res.json({
            status: 500,
            message: error.message,
        });
    }
});
exports.updateImageAccount = updateImageAccount;
