import { v2 as cloudinary } from "cloudinary";
import { unlink } from "node:fs/promises";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (localFilePath) => {
  if (!localFilePath) {
    throw new TypeError("A local file path is required for upload.");
  }

  const response = await cloudinary.uploader.upload(localFilePath, {
    resource_type: "auto",
  });
  await unlink(localFilePath);

  return response;
};

export { uploadOnCloudinary };
