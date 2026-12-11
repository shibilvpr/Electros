import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

export const backupDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const db = mongoose.connection.db;

        const backupDir = path.join(process.cwd(), "backups");
        if (!fs.existsSync(backupDir)) {
            fs.mkdirSync(backupDir, { recursive: true });
        }

        const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
        const backupFile = path.join(backupDir, `db_backup_${timestamp}.json`);

        const collections = ["users", "categories", "products", "orders"];
        const backupData = {};

        for (const colName of collections) {
            const data = await db.collection(colName).find({}).toArray();
            backupData[colName] = data;
            console.log(`📦 Backed up ${data.length} records from '${colName}'`);
        }

        fs.writeFileSync(backupFile, JSON.stringify(backupData, null, 2), "utf8");
        console.log(`✅ Backup successfully saved to: ${backupFile}`);
        return { success: true, backupFile, timestamp };
    } catch (error) {
        console.error("❌ Database backup failed:", error);
        throw error;
    }
};

// If run directly
if (process.argv[1] && process.argv[1].endsWith("backupDB.js")) {
    backupDatabase()
        .then(() => process.exit(0))
        .catch(() => process.exit(1));
}
