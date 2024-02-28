import { deleteImage } from "../../libs/cloudinary.js";
import credsProfile from "../../schemas/creds-profile.js";

export const updatePictureURL = async (req, res) => {
  const { id } = req.params;
  const data = await credsProfile.findById(id);

  const { url } = req.body;
  const avatar = {
    picture: {
      url,
      public_id: "@avatar-mart",
      status: true,
    },
  };
  if (data.picture.status === true) {
    await deleteImage(data.picture.public_id);
  }
  await credsProfile.findByIdAndUpdate(data._id, avatar, { new: true });
  return res.json({
    message: "Your avatar has been updated",
    status: 200,
  });
};
