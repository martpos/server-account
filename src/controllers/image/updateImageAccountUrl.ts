import { Response } from "express";
import { deleteImage } from "../../libs";
import { Req } from "../../models";
import account from "../../schemas/account";

export const updateImageAccountUrl = async (req: Req, res: Response) => {
  const { url } = req.body;
  const data = await account.findOne({ "auth.id": req?.user?.id });

  await deleteImage(data?.image?.id!);
  await account.findByIdAndUpdate(
    data?._id,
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
