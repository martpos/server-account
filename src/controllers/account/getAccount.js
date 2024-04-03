import account from "../../schemas/account.js";
import { not_image } from "../../utilities/index.js";
import { v4 as id } from "uuid";

export const getAccount = async (req, res) => {
  try {
    const data = await account.findOne({ "auth.id": req?.user?.id });
    const generated_id = id();
    if (data === null) {
      const newAccount = new account({
        id: generated_id,
        name: req.user?.name,
        username: generated_id,
        image: {
          url: not_image,
          id: "@mart no image",
        },
        auth: {
          id: req.user?.id,
          account: req.user?.account ?? "google",
        },
      });
      await newAccount.save();
      return res.json({
        status: 204,
        message: "Account saved successfully",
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
        error: error.message,
      },
    });
  }
};
