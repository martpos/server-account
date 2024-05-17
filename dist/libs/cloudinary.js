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
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteImage = exports.uploadImage = exports.config = void 0;
const cloudinary_1 = require("cloudinary");
exports.config = cloudinary_1.v2.config({
    cloud_name: "jeffersoncloud",
    api_key: "736842571468583",
    api_secret: "XBZuQH9IA5WW2u6-Uw7yaK6xtts",
});
const uploadImage = (filePath) => __awaiter(void 0, void 0, void 0, function* () {
    return yield cloudinary_1.v2.uploader.upload(filePath, {
        folder: "account_mart",
        transformation: [
            { height: 700, width: 700, crop: "fill" },
            { quality: "auto:best" },
        ],
    });
});
exports.uploadImage = uploadImage;
const deleteImage = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield cloudinary_1.v2.uploader.destroy(id);
});
exports.deleteImage = deleteImage;
