"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const account_model = new mongoose_1.Schema({
    id: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: false,
    },
    last_name: {
        type: String,
        required: false,
        default: "",
    },
    username: {
        type: String,
        unique: true,
        required: false,
        default: "",
    },
    image: {
        url: {
            type: String,
            required: false,
        },
        id: {
            type: String,
            required: false,
        },
    },
    person: {
        type: String,
        required: false,
        default: "",
    },
    email: {
        type: String,
        trim: true,
        default: "",
    },
    country: {
        type: String,
        trim: true,
        default: "",
    },
    status: {
        type: Boolean,
        required: false,
        default: false,
    },
    suscription: {
        type: String,
        required: false,
        default: "free",
    },
    suscription_code: {
        type: Number,
        required: false,
        default: 15161,
    },
    auth: {
        id: {
            type: String,
            required: true,
        },
        account: {
            type: String,
            required: true,
        },
    },
    private: {
        type: Boolean,
        required: false,
        default: true,
    },
}, { timestamps: true });
exports.default = (0, mongoose_1.model)("account", account_model);
