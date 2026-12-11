import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const PERMANENT_ADMIN_EMAIL = "shibilvpr@gmail.com";

export const ensurePermanentAdmin = async () => {
    try {
        const adminEmail = PERMANENT_ADMIN_EMAIL;
        const adminPassword = "shibil@13348";

        let admin = await User.findOne({ email: adminEmail });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(adminPassword, salt);

        if (!admin) {
            admin = await User.create({
                name: "Shibil Admin",
                email: adminEmail,
                password: hashedPassword,
                role: "admin",
            });
            console.log(`✅ Permanent admin created successfully: ${adminEmail}`);
        } else {
            // Ensure role is admin and password is valid
            admin.role = "admin";
            admin.password = hashedPassword;
            await admin.save();
            console.log(`✅ Permanent admin updated & verified: ${adminEmail}`);
        }
    } catch (error) {
        console.error("❌ Error ensuring permanent admin:", error);
    }
};
