import { deleteImage, uploadImage } from "../../libs/index.js";
import account from "../../schemas/account.js";
import fs from "fs-extra";

export const updateImageAccount = async (req, res) => {
  try {
    const data = await account.findOne({ "auth.id": req.user.id });

    if (req.files === null) {
      return res.json({
        message: "Photo is required for change your photo profile",
        status: 200,
      });
    }

    let image = {
      url: "",
      id: "",
    };

    if (req.files) {
      await deleteImage(data.image.id);
      const result = await uploadImage(req.files.photo.tempFilePath);
      await fs.remove(req.files.photo.tempFilePath);

      image = {
        url: result.secure_url,
        id: result.public_id,
      };
    }
    await account.findOneAndUpdate(
      { "auth.id": req.user.id },
      { image },
      { new: true }
    );

    return res.json({
      message: "Your photo has been uploaded successfully",
      status: 200,
    });
  } catch (error) {
    return res.json({
      status: 500,
      message: error.message,
    });
  }
};
