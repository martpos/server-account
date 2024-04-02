import account from "../../schemas/account.js";
import { v4 as v4id } from "uuid";
import geoip from "geoip-lite";

export const getAccount = async (req, res) => {
  console.log(req.clientIP);

  const ip = req.clientIP;
  const geo = geoip.lookup(ip);
  console.log(geo);
  try {
    const { auth, name } = req.body;

    if (auth.id === undefined) {
      return res.json({ message: "ID is required" });
    }

    const data = await account.findOne({ "auth.id": auth.id });

    const not_image =
      "https://res.cloudinary.com/jeffersoncloud/image/upload/v1709414821/avatars-mart/bbnqrcaithflzingndk8.svg";

    const generated_id = v4id();
    if (data === null) {
      const newAccount = new account({
        id: generated_id,
        name,
        username: generated_id,
        image: {
          url: not_image,
          id: "@mart no image",
        },
        auth: {
          id: auth.id,
          account: auth.account,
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
      message: "Information found, and sent successfully",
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
