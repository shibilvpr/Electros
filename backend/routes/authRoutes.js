import express from "express";
import {
    sendOTP,
    registerUser,
    loginUser,
    getUserProfile,
    toggleWishlist,
    getAllUsers,
    updateUserRole,
    toggleUserBlock,
    deleteUser,
} from "../controllers/authController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/send-otp", sendOTP);
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getUserProfile);
router.post("/wishlist", protect, toggleWishlist);
router.get("/users", protect, admin, getAllUsers);
router.put("/users/:id/role", protect, admin, updateUserRole);
router.put("/users/:id/block", protect, admin, toggleUserBlock);
router.delete("/users/:id", protect, admin, deleteUser);

export default router;
