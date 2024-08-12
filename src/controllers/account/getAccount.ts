import { Response } from "express";
import account from "../../schemas/account";
import { not_image } from "../../utilities";
import { v4 as id } from "uuid";
import { Req } from "../../models";
import { mid } from "@mart-dev/id";

export const getAccount = async (req: Req, res: Response) => {
  try {
    const { jwt } = req.body;
    const { name } = req.query;
    const data = await account.findOne({ "auth.id": req.auth.id });
    const generated_id = id();
    if (data === null) {
      const newAccount = new account({
        id: generated_id,
        name: name ??  mid({ prefix: "User", length: 5, charactersSet: "numbers" }),
        username:  mid({ prefix: String(name), length: 5, charactersSet: "numbers" }) ,
        image: {
          url: not_image,
          id: "@mart no image",
        },
        auth: {
          id: req.auth.id,
          account: "mart",
        },
      });
      await newAccount.save();
      return res.json({
        status: 204,
        message: "Account saved successfully",
      });
    }

    if (jwt) {
      return res.json({
        account: {
          name: data.name,
          image: data.image?.url,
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
  } catch (error) {
    return res.json({
      status: 500,
      message: {
        success: null,
        error: error,
      },
    });
  }
};
