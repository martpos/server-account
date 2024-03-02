import { deleteImage } from "../../libs/cloudinary.js";
import account from "../../schemas/account.js";

export const updateImageAccountUrl = async (req, res) => {
  const { auth, url } = req.body;
  const data = await account.findOne({ "auth.id": auth.id });
  const avatar = {
    imagen: {
      url,
      id: "@avatar-mart",
    },
  };
  await deleteImage(data.image.id);
  await account.findOneAndUpdate({ "auth.id": auth.id }, avatar, {
    new: true,
  });
  return res.json({
    message: "Your avatar has been updated",
    status: 200,
  });
};
