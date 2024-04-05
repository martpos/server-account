import { Response } from "express";
import { deleteImage, uploadImage } from "../../libs";
import { Req } from "../../models";
import account from "../../schemas/account";
import fs from "fs-extra";

export const updateImageAccount = async (req: Req, res: Response) => {
  try {
    const data = await account.findOne({ "auth.id": req?.user?.id });

    if (!req.files || !req.files.photo) {
      return res.json({
        message: "Photo is required to change your photo profile",
        status: 200,
      });
    }

    let image = {
      url: "",
      id: "",
    };

    if (req.files.photo) {
      await deleteImage(data?.image?.id!);
      const tempFilePath =
        req.files.photo instanceof Array
          ? req.files.photo[0].tempFilePath
          : req.files.photo.tempFilePath;
      const result = await uploadImage(tempFilePath);
      await fs.remove(tempFilePath);

      image = {
        url: result.secure_url,
        id: result.public_id,
      };
    }
    await account.findOneAndUpdate(
      { "auth.id": req?.user?.id },
      { image },
      { new: true }
    );

    return res.json({
      message: "Your photo has been uploaded successfully",
      status: 200,
    });
  } catch (error: any) {
    return res.json({
      status: 500,
      message: error.message,
    });
  }
};
