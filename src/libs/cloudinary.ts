import { v2 as cloudinary } from "cloudinary";

export const config = cloudinary.config({
  cloud_name: "jeffersoncloud",
  api_key: "736842571468583",
  api_secret: "XBZuQH9IA5WW2u6-Uw7yaK6xtts",
});

export const uploadImage = async (filePath: string) => {
  return await cloudinary.uploader.upload(filePath, {
    folder: "account_mart",
    transformation: [
      { height: 700, width: 700, crop: "fill" },
      { quality: "auto:best" },
    ],
  });
};

export const deleteImage = async (id: string) => {
  return await cloudinary.uploader.destroy(id);
};
