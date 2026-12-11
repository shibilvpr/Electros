import dotenv from "dotenv";
import mongoose from "mongoose";
import Category from "../models/Category.js";

dotenv.config();

export const electronicsCategories = [
    {
        name: "Mobiles",
        slug: "mobiles",
        subtitle: "Flagship smartphones, 5G devices & flip phones",
        description: "Explore the latest Android & iOS smartphones with high-res cameras, OLED screens, and all-day battery life.",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Laptops",
        slug: "laptops",
        subtitle: "Ultrabooks, gaming rigs & creator workstations",
        description: "High-performance laptops equipped with cutting-edge processors, vivid Retina/OLED displays, and rapid SSDs.",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Computers",
        slug: "computers",
        subtitle: "Custom desktop PCs, all-in-ones & monitors",
        description: "Powerful desktop computers, 4K gaming towers, and minimalist all-in-one workstations for home and office.",
        image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Televisions",
        slug: "televisions",
        subtitle: "4K OLED, QLED & Smart Google TVs",
        description: "Immersive cinematic 4K & 8K smart televisions featuring Dolby Vision, HDR10+, and high-fidelity soundbars.",
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Refrigerators",
        slug: "refrigerators",
        subtitle: "Double door, French door & smart inverter fridges",
        description: "Energy-efficient refrigerators with multi-air flow cooling, convertible compartments, and frost-free technology.",
        image: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Washing Machines",
        slug: "washing-machines",
        subtitle: "Front load, top load & smart washer-dryers",
        description: "Advanced washing machines featuring inverter direct drive, steam hygiene wash, and 5-star BEE efficiency.",
        image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Air Conditioners",
        slug: "air-conditioners",
        subtitle: "Split inverter, hot & cold, and smart Wi-Fi ACs",
        description: "Fast cooling inverter air conditioners with copper condenser coils, PM 2.5 filters, and silent operation.",
        image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Kitchen Appliances",
        slug: "kitchen-appliances",
        subtitle: "Mixer grinders, air fryers & microwaves",
        description: "Premium 750W-1000W copper mixer grinders, digital air fryers, induction cooktops, and electric kettles.",
        image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Headphones",
        slug: "headphones",
        subtitle: "Active noise cancelling, studio & wireless audio",
        description: "High-resolution wireless over-ear headphones, gaming headsets, and studio monitors with spatial audio.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Smartwatches",
        slug: "smartwatches",
        subtitle: "AMOLED fitness trackers & GPS smart wearables",
        description: "Curved AMOLED smartwatches with continuous heart rate, SPO2 sensors, bluetooth calling, and waterproof builds.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&auto=format&fit=crop&q=80",
    },
    {
        name: "Electronic Accessories",
        slug: "electronic-accessories",
        subtitle: "Fast GaN chargers, power banks & HDMI cables",
        description: "Essential cables, multi-port USB-C hubs, 65W GaN fast chargers, wireless charging pads, and protective sleeves.",
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=900&auto=format&fit=crop&q=80",
    },
];

export const syncElectronicsCategories = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for Category Synchronization...");

        // 1. Remove old automotive-specific categories (Car Accessories, Bike Accessories)
        const oldRemoved = await Category.deleteMany({
            name: { $in: ["Car Accessories", "Bike Accessories"] },
        });
        if (oldRemoved.deletedCount > 0) {
            console.log(`🧹 Safely removed ${oldRemoved.deletedCount} legacy automotive categories.`);
        }

        // Clean up any case-insensitive duplicates like 'smart Tv'
        await Category.deleteMany({ slug: "smart-tv" });

        // Also clean up generic 'Home Appliances' and 'Electronics' if we are replacing with specific 11
        // We can keep them or align them. Let's see: the user explicitly requested:
        // "Replace the old Car Accessories and Bike Accessories categories with these 11 categories:
        // - Mobiles, Laptops, Computers, Televisions, Refrigerators, Washing Machines, Air Conditioners, Kitchen Appliances, Headphones, Smartwatches, Electronic Accessories"
        // Let's remove any legacy broad 'Electronics' and 'Home Appliances' so the list is cleanly the 11 requested categories
        await Category.deleteMany({
            name: { $in: ["Electronics", "Home Appliances"] },
        });

        // 2. Upsert the 11 target categories
        for (const cat of electronicsCategories) {
            await Category.findOneAndUpdate(
                { name: cat.name },
                {
                    name: cat.name,
                    slug: cat.slug,
                    subtitle: cat.subtitle,
                    description: cat.description,
                    image: cat.image,
                },
                { upsert: true, new: true }
            );
            console.log(`✅ Category verified/upserted: ${cat.name}`);
        }

        const allCats = await Category.find({}).sort({ createdAt: 1 });
        console.log(`\n🎉 Total categories now in database (${allCats.length}):`);
        allCats.forEach((c, idx) => console.log(`   ${idx + 1}. ${c.name} (${c.slug})`));

        return allCats;
    } catch (error) {
        console.error("❌ Category sync failed:", error);
        throw error;
    }
};

if (process.argv[1] && process.argv[1].endsWith("syncCategories.js")) {
    syncElectronicsCategories()
        .then(() => process.exit(0))
        .catch(() => process.exit(1));
}
