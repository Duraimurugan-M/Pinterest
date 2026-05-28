import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { Readable } from "stream";
import cloudinary from "../config/cloudinary.js";

const isMissing = (value) => {
  const normalized = String(value || "").trim().toLowerCase();
  return (
    !normalized ||
    normalized.startsWith("your-") ||
    normalized.startsWith("replace-") ||
    normalized.includes("your_") ||
    normalized.includes("api-key") ||
    normalized.includes("api_secret")
  );
};

const hasCloudinaryConfig = () =>
  process.env.CLOUDINARY_UPLOAD_ENABLED === "true" &&
  !isMissing(process.env.CLOUDINARY_CLOUD_NAME) &&
  !isMissing(process.env.CLOUDINARY_API_KEY) &&
  !isMissing(process.env.CLOUDINARY_API_SECRET);

const uploadLocalImage = async (file, req) => {
  const extension = path.extname(file.originalname || "") || ".jpg";
  const filename = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${extension}`;
  const uploadDir = path.resolve("uploads");
  await fs.mkdir(uploadDir, { recursive: true });

  const filePath = path.join(uploadDir, filename);
  await fs.writeFile(filePath, file.buffer);

  return {
    secure_url: `/uploads/${filename}`,
    public_id: `local/${filename}`,
    width: 0,
    height: 0,
    storage: "local",
  };
};

export const uploadImage = (file, req, folder = "pinterest-project") => {
  if (!hasCloudinaryConfig()) {
    return uploadLocalImage(file, req);
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        quality: "auto",
        fetch_format: "auto",
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    Readable.from(file.buffer).pipe(stream);
  });
};

export const deleteImage = async (publicId) => {
  if (!publicId) return;
  if (publicId.startsWith("local/")) {
    const filename = publicId.replace("local/", "");
    await fs.rm(path.resolve("uploads", filename), { force: true });
    return;
  }
  await cloudinary.uploader.destroy(publicId);
};
