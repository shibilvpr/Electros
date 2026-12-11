import nodemailer from "nodemailer";

const sendEmail = async ({ to, subject, html, text }) => {
    const gmailUser = process.env.GMAIL_USER ? process.env.GMAIL_USER.trim() : "";
    let gmailPass = process.env.GMAIL_APP_PASSWORD ? process.env.GMAIL_APP_PASSWORD.trim() : "";
    // Remove spaces from App Password if pasted as 4-character chunks
    gmailPass = gmailPass.replace(/\s+/g, "");

    if (!gmailUser || !gmailPass) {
        console.warn("⚠️ GMAIL_USER or GMAIL_APP_PASSWORD is not set in backend/.env file.");
        return {
            success: false,
            message: "Gmail credentials not set in backend/.env file.",
        };
    }

    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: gmailUser,
                pass: gmailPass,
            },
        });

        const mailOptions = {
            from: `"Electros Verification" <${gmailUser}>`,
            to,
            subject,
            text,
            html,
        };

        const info = await transporter.sendMail(mailOptions);
        console.log(`✉️ OTP Email sent successfully to ${to}: ${info.messageId}`);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error("❌ Nodemailer Email Error:", error.message);
        return {
            success: false,
            error: error.message,
        };
    }
};

export default sendEmail;
