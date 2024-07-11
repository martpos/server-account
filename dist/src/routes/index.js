"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.account = void 0;
const express_1 = require("express");
const controllers_1 = require("../controllers");
exports.account = (0, express_1.Router)();
const welcome = {
    message: "Welcome to api mart pos creds",
};
exports.account.get("/", (_req, res) => res.json(welcome));
exports.account.post("/getAccount", controllers_1.getAccount);
exports.account.put("/updateAccount", controllers_1.updateAccount);
exports.account.put("/updateImageAccount", controllers_1.updateImageAccount);
exports.account.put("/updateImageAccountUrl", controllers_1.updateImageAccountUrl);
