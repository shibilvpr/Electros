import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { uploadImages } from "../controllers/uploadController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

const handleUploadFiles = (req, res, next) => {
    upload.array("images", 10)(req, res, (err) => {
        if (err) {
            return res.status(400).json({
                success: false,
                message: err.message || "Invalid image upload payload",
            });
        }
        next();
    });
};

router.post("/", protect, admin, handleUploadFiles, uploadImages);

export default router;
