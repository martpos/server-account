import { Response } from "express";
import { Req } from "../../models";
import account from "../../schemas/account";

export const updateAccount = async (req: Req, res: Response) => {
  try {
    const { name, last_name, username, person, country, email } = req.body;

    if (username) {
      const usernameFound = await account.findOne({ username });
      if (usernameFound && usernameFound?.auth?.id !== req.user?.id) {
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

    const updatedAccount = await account.findOneAndUpdate(
      { "auth.id": req.user?.id },
      dataUpdated,
      { new: true }
    );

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
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: "Internal server error",
    });
  }
};
