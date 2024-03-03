import { deleteImage } from "../../libs/cloudinary.js";
import account from "../../schemas/account.js";

export const updateImageAccountUrl = async (req, res) => {
  const { auth, url } = req.body;
  const data = await account.findOne({ "auth.id": auth.id });
  await deleteImage(data.image.id);
  await account.findByIdAndUpdate(
    data._id,
    {
      image: {
        url,
        id: "@avatar-mart",
      },
    },
    { new: true }
  );
  return res.json({
    message: "Your avatar has been updated",
    status: 200,
  });
};
