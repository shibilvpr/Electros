import User from "../models/User.js";
import Otp from "../models/Otp.js";
import sendEmail from "../utils/sendEmail.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Helper function to generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || "electros_secret_key", {
        expiresIn: "30d",
    });
};

// Send OTP Email for Signup
export const sendOTP = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all required fields",
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email is already registered",
            });
        }

        // Generate 6 digit OTP
        const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

        // Clear existing OTPs for this email
        await Otp.deleteMany({ email: normalizedEmail });

        // Save OTP
        await Otp.create({
            email: normalizedEmail,
            otp: otpCode,
        });

        console.log(`\n========================================`);
        console.log(`🔑 OTP CODE GENERATED FOR [ ${normalizedEmail} ]: ${otpCode}`);
        console.log(`========================================\n`);

        // Email HTML template
        const emailHtml = `
            <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f8fafc; padding: 30px; color: #1e293b;">
                <div style="max-width: 500px; margin: 0 auto; background: #ffffff; padding: 32px; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border-top: 4px solid #000000;">
                    <h2 style="margin-top: 0; color: #000000; font-size: 24px; font-weight: 800; letter-spacing: -0.5px;">Verify Your Email Address</h2>
                    <p style="font-size: 15px; color: #334155; line-height: 1.5;">Hello <strong>${name}</strong>,</p>
                    <p style="font-size: 14px; color: #64748b; line-height: 1.5;">Thank you for signing up with Electros. Enter the 6-digit OTP code below to verify your email address and activate your account:</p>
                    
                    <div style="text-align: center; margin: 28px 0;">
                        <span style="font-size: 34px; font-weight: 800; letter-spacing: 8px; color: #000000; background-color: #f1f5f9; padding: 14px 28px; border-radius: 8px; display: inline-block; border: 1px dashed #cbd5e1;">${otpCode}</span>
                    </div>

                    <p style="font-size: 13px; color: #94a3b8; line-height: 1.4;">This verification code is valid for <strong>10 minutes</strong>. If you did not initiate this signup, please ignore this email.</p>
                    <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
                    <p style="font-size: 12px; color: #94a3b8; text-align: center; margin: 0;">© 2026 Electros Inc. All rights reserved.</p>
                </div>
            </div>
        `;

        const emailResult = await sendEmail({
            to: normalizedEmail,
            subject: `${otpCode} is your Electros verification code`,
            html: emailHtml,
            text: `Your Electros verification OTP code is: ${otpCode}`,
        });

        res.status(200).json({
            success: true,
            message: emailResult.success
                ? `Verification code sent to ${normalizedEmail}. Please check your email inbox.`
                : `Verification code generated: ${otpCode}`,
            otpSent: emailResult.success,
            ...(emailResult.success ? {} : { otpCode }),
        });
    } catch (error) {
        console.error("Send OTP error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to process verification OTP code request",
            error: error.message,
        });
    }
};

// Register User (Verifying OTP)
export const registerUser = async (req, res) => {
    try {
        const { name, email, password, otp } = req.body;

        if (!name || !email || !password || !otp) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all fields including the OTP code",
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email is already registered",
            });
        }

        // Verify OTP code
        const validOtpRecord = await Otp.findOne({ email: normalizedEmail, otp: otp.trim() });
        if (!validOtpRecord) {
            return res.status(400).json({
                success: false,
                message: "Invalid or expired OTP code. Please request a new verification code.",
            });
        }

        // Remove OTP record after successful verification
        await Otp.deleteMany({ email: normalizedEmail });

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // First registered user or shibilvpr@gmail.com is admin
        const userCount = await User.countDocuments();
        const role = (userCount === 0 || normalizedEmail === "shibilvpr@gmail.com") ? "admin" : "user";

        const user = await User.create({
            name,
            email: normalizedEmail,
            password: hashedPassword,
            role,
        });

        const token = generateToken(user._id);

        res.status(201).json({
            success: true,
            message: "Email verified & account registered successfully!",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isBlocked: user.isBlocked,
                wishlist: user.wishlist,
            },
            token,
        });
    } catch (error) {
        console.error("Register error:", error);
        res.status(500).json({
            success: false,
            message: "Server error during registration",
            error: error.message,
        });
    }
};

// Login User
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password",
            });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const user = await User.findOne({ email: normalizedEmail });
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        if (user.isBlocked) {
            return res.status(403).json({
                success: false,
                message: "Your account has been blocked by an administrator.",
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const token = generateToken(user._id);

        res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isBlocked: user.isBlocked,
                wishlist: user.wishlist,
            },
            token,
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({
            success: false,
            message: "Server error during login",
            error: error.message,
        });
    }
};

// Get Profile
export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select("-password").populate("wishlist");
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        res.status(200).json({
            success: true,
            user,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to get user profile",
            error: error.message,
        });
    }
};

// Toggle Wishlist
export const toggleWishlist = async (req, res) => {
    try {
        const { productId } = req.body;
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        const index = user.wishlist.indexOf(productId);
        let message = "";

        if (index > -1) {
            user.wishlist.splice(index, 1);
            message = "Removed from wishlist";
        } else {
            user.wishlist.push(productId);
            message = "Added to wishlist";
        }

        await user.save();

        res.status(200).json({
            success: true,
            message,
            wishlist: user.wishlist,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update wishlist",
            error: error.message,
        });
    }
};

// Get All Users (Admin)
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password").sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            users,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch users",
            error: error.message,
        });
    }
};

// Update User Role (Admin)
export const updateUserRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { role } = req.body;

        if (!role || !["user", "admin"].includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Valid role ('user' or 'admin') is required",
            });
        }

        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        // Permanent admin safeguard
        if (user.email === "shibilvpr@gmail.com" && role !== "admin") {
            return res.status(400).json({
                success: false,
                message: "Cannot modify permanent admin role",
            });
        }

        user.role = role;
        await user.save();

        res.status(200).json({
            success: true,
            message: `User role updated to ${role}`,
            user,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update user role",
            error: error.message,
        });
    }
};

// Toggle User Block Status (Admin)
export const toggleUserBlock = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        // Permanent admin safeguard
        if (user.email === "shibilvpr@gmail.com") {
            return res.status(400).json({
                success: false,
                message: "Cannot block permanent super admin account",
            });
        }

        // Self-block safeguard
        if (user._id.toString() === req.user._id.toString()) {
            return res.status(400).json({
                success: false,
                message: "You cannot block your own admin account",
            });
        }

        user.isBlocked = !user.isBlocked;
        await user.save();

        res.status(200).json({
            success: true,
            message: `User account ${user.isBlocked ? "blocked" : "unblocked"} successfully`,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isBlocked: user.isBlocked,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update block status",
            error: error.message,
        });
    }
};

// Delete User (Admin)
export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        // Permanent admin safeguard
        if (user.email === "shibilvpr@gmail.com") {
            return res.status(400).json({
                success: false,
                message: "Cannot delete permanent super admin account",
            });
        }

        // Self-delete safeguard
        if (user._id.toString() === req.user._id.toString()) {
            return res.status(400).json({
                success: false,
                message: "You cannot delete your own admin account",
            });
        }

        await User.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "User deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete user",
            error: error.message,
        });
    }
};
