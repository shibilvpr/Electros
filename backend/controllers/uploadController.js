import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import cloudinary from "../config/cloudinary.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOCAL_UPLOAD_DIR = path.resolve(__dirname, "../uploads/products");

// Sync upload timestamp with Cloudinary HTTP Date header to avoid clock-skew rejections
const getCloudinaryTimestamp = async () => {
    try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 2500);
        const res = await fetch("https://api.cloudinary.com", {
            method: "HEAD",
            signal: controller.signal,
        });
        clearTimeout(timer);
        const dateHeader = res.headers.get("date");
        if (dateHeader) {
            const parsed = new Date(dateHeader).getTime();
            if (!Number.isNaN(parsed)) {
                return Math.floor(parsed / 1000);
            }
        }
    } catch {
        // Fallback to local clock when offline/timed out
    }
    return Math.floor(Date.now() / 1000);
};

const saveFilesLocally = (req, files) => {
    fs.mkdirSync(LOCAL_UPLOAD_DIR, { recursive: true });
    const baseUrl = `${req.protocol}://${req.get("host")}`;

    return files.map((file, idx) => {
        const extFromMime = file.mimetype?.split("/")[1]?.replace(/[^a-z0-9]/gi, "") || "jpg";
        const origExt = path.extname(file.originalname || "").replace(".", "");
        const ext = origExt || extFromMime;
        const filename = `product_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
        const destPath = path.join(LOCAL_UPLOAD_DIR, filename);
        fs.writeFileSync(destPath, file.buffer);

        return {
            public_id: `local_${filename}`,
            url: `${baseUrl}/uploads/products/${filename}`,
        };
    });
};

// Upload multiple images to Cloudinary (with automatic clock sync & local disk fallback)
export const uploadImages = async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No image files provided",
            });
        }

        const hasCloudinaryConfig =
            Boolean(process.env.CLOUDINARY_CLOUD_NAME) &&
            Boolean(process.env.CLOUDINARY_API_KEY) &&
            Boolean(process.env.CLOUDINARY_API_SECRET);

        if (hasCloudinaryConfig) {
            try {
                const timestamp = await getCloudinaryTimestamp();
                const uploadPromises = req.files.map((file) => {
                    return new Promise((resolve, reject) => {
                        const stream = cloudinary.uploader.upload_stream(
                            {
                                folder: "Electros/products",
                                timestamp,
                            },
                            (error, result) => {
                                if (error) return reject(error);
                                resolve({
                                    public_id: result.public_id,
                                    url: result.secure_url,
                                });
                            }
                        );
                        stream.end(file.buffer);
                    });
                });

                const uploadedImages = await Promise.all(uploadPromises);
                return res.status(200).json({
                    success: true,
                    message: "Images uploaded successfully",
                    images: uploadedImages,
                });
            } catch (cloudErr) {
                console.warn("Cloudinary upload failed:", cloudErr.message);
                if (process.env.VERCEL) {
                    return res.status(500).json({
                        success: false,
                        message: "Cloudinary image upload failed on Vercel serverless. Verify CLOUDINARY_* environment variables.",
                        error: cloudErr.message,
                    });
                }
            }
        }

        if (process.env.VERCEL) {
            return res.status(500).json({
                success: false,
                message: "Cloudinary environment variables are missing in Vercel backend settings.",
            });
        }

        // Local disk fallback when Cloudinary is unavailable during local development
        const localImages = saveFilesLocally(req, req.files);
        return res.status(200).json({
            success: true,
            message: "Images uploaded to local storage successfully",
            images: localImages,
        });
    } catch (error) {
        console.error("Upload controller error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to upload product images",
            error: error.message,
        });
    }
};
