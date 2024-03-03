import { Router } from "express";
import {
  getAccount,
  updateAccount,
  updateImageAccount,
  updateImageAccountUrl,
} from "../controllers/index.js";

export const account = Router();
const welcome = {
  message: "Welcome to api mart pos creds",
};

account.get("/", (req, res) => res.json(welcome));
account.post("/getAccount", getAccount);
account.put("/updateAccount", updateAccount);
account.put("/updateImageAccount/:id", updateImageAccount);
account.put("/updateImageAccountUrl", updateImageAccountUrl);
