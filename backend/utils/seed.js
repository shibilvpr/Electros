import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../models/Product.js";
import connectDB from "../config/db.js";

import path from "path";

dotenv.config({ path: "backend/.env" });
if (!process.env.MONGO_URI) {
    dotenv.config();
}

const sampleProducts = [
    // Electronics
    {
        name: "AuraSound Pro Wireless Headphones",
        description: "Active noise canceling over-ear wireless headphones with 40-hour battery life, high-res audio drivers, and ultra-soft memory foam earcups.",
        price: 14999,
        offerPrice: 11999,
        category: "Electronics",
        brand: "AuraSound",
        stock: 25,
        featured: true,
        images: [
            {
                public_id: "sample_headphone",
                url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
            },
        ],
        categoryDetails: {
            productType: "Headphones",
            model: "Pro 2026",
            color: "Matte Black",
            warranty: "1 Year Manufacturer",
            connectivity: "Bluetooth 5.3 & 3.5mm Aux",
            batteryCapacity: "800mAh (40 Hours)",
        },
    },
    {
        name: "UltraBook Pro 15 M3 Laptop",
        description: "Ultra-thin laptop featuring 15.6-inch Retina display, 16GB unified memory, 512GB NVMe SSD, and 18-hour battery endurance.",
        price: 99999,
        offerPrice: 89999,
        category: "Electronics",
        brand: "TechCraft",
        stock: 12,
        featured: true,
        images: [
            {
                public_id: "sample_laptop",
                url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80",
            },
        ],
        categoryDetails: {
            productType: "Laptop",
            model: "UltraBook 15",
            ram: "16GB LPDDR5",
            storage: "512GB NVMe SSD",
            processor: "Octa-Core M3",
            displaySize: "15.6 Inch QHD+",
            operatingSystem: "Windows 11 Home",
            warranty: "2 Years",
        },
    },
    {
        name: "PulseFit X Smartwatch",
        description: "AMOLED fitness smartwatch with continuous heart rate monitoring, SPO2 sensor, built-in GPS, and 100+ sports modes.",
        price: 4999,
        offerPrice: 3499,
        category: "Electronics",
        brand: "PulseFit",
        stock: 50,
        featured: false,
        images: [
            {
                public_id: "sample_smartwatch",
                url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
            },
        ],
        categoryDetails: {
            productType: "Smartwatch",
            model: "PulseFit X",
            color: "Space Gray",
            displaySize: "1.43 Inch AMOLED",
            batteryCapacity: "350mAh (7 Days)",
            warranty: "1 Year",
        },
    },

    // Car Accessories
    {
        name: "DriveSafe 4K Front & Rear Dash Cam",
        description: "Dual channel 4K UHD dash camera with night vision, G-sensor collision detection, Wi-Fi connectivity, and 24/7 parking mode.",
        price: 8999,
        offerPrice: 6999,
        category: "Car Accessories",
        brand: "DriveSafe",
        stock: 18,
        featured: true,
        images: [
            {
                public_id: "sample_dashcam",
                url: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop&q=80",
            },
        ],
        categoryDetails: {
            accessoryType: "Dash Camera",
            compatibleCarBrand: "Universal",
            compatibleCarModel: "All SUV & Sedan Models",
            compatibleModelYear: "2015-2026",
            material: "ABS Polymer",
            color: "Black",
            installationType: "Windshield Mount / Plug & Play",
            warranty: "1 Year",
        },
    },
    {
        name: "Luxury Breathable Leather Seat Covers",
        description: "Premium ergonomic PU leather seat cushion covers with high-density sponge padding for maximum comfort and durability.",
        price: 5499,
        offerPrice: 4299,
        category: "Car Accessories",
        brand: "AutoLux",
        stock: 30,
        featured: false,
        images: [
            {
                public_id: "sample_seatcover",
                url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80",
            },
        ],
        categoryDetails: {
            accessoryType: "Seat Cover",
            compatibleCarBrand: "Toyota / Hyundai / Honda / Tata",
            compatibleCarModel: "Universal Fit SUV & Hatchback",
            material: "Premium PU Leather",
            color: "Black & Tan",
            warranty: "1 Year",
        },
    },

    // Bike Accessories
    {
        name: "AeroShield Full-Face Helmet DOT Certified",
        description: "Aerodynamic lightweight helmet with dual visor, removable washable liner, emergency quick release pads, and anti-fog shield.",
        price: 3999,
        offerPrice: 3299,
        category: "Bike Accessories",
        brand: "AeroShield",
        stock: 40,
        featured: true,
        images: [
            {
                public_id: "sample_helmet",
                url: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&auto=format&fit=crop&q=80",
            },
        ],
        categoryDetails: {
            accessoryType: "Helmet",
            compatibleBikeBrand: "Universal",
            compatibleBikeModel: "All Bikes",
            material: "High Impact Polycarbonate Shell",
            color: "Matte Black / Neon Yellow",
            warranty: "2 Years",
        },
    },
    {
        name: "Metal Mount Heavy-Duty Bike Phone Holder",
        description: "Vibration-proof aluminum alloy bike mobile holder with 360-degree rotation and secure mechanical lock mechanism.",
        price: 1299,
        offerPrice: 899,
        category: "Bike Accessories",
        brand: "RiderGrip",
        stock: 75,
        featured: false,
        images: [
            {
                public_id: "sample_phoneholder",
                url: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&auto=format&fit=crop&q=80",
            },
        ],
        categoryDetails: {
            accessoryType: "Phone Mount",
            compatibleBikeBrand: "Yamaha / Royal Enfield / KTM / Honda",
            material: "CNC Aluminum Alloy",
            color: "Black",
            installationType: "Handlebar Clamp",
        },
    },

    // Home Appliances
    {
        name: "ChefPro 750W Heavy Duty Mixer Grinder",
        description: "High-torque 750W copper motor mixer grinder equipped with 4 stainless steel leak-proof jars and air ventilation technology.",
        price: 4499,
        offerPrice: 3499,
        category: "Home Appliances",
        brand: "ChefPro",
        stock: 20,
        featured: true,
        images: [
            {
                public_id: "sample_mixer",
                url: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=800&auto=format&fit=crop&q=80",
            },
        ],
        categoryDetails: {
            applianceType: "Mixer Grinder",
            model: "ChefPro Max 750",
            capacity: "1.5L Liquidizing + 1L Dry + 0.4L Chutney",
            powerConsumption: "750 Watts",
            energyRating: "5 Star",
            warranty: "2 Years Motor Warranty",
            color: "Metallic Silver",
        },
    },
    {
        name: "CleanMate Robotic Vacuum Cleaner & Mop",
        description: "Smart LiDAR navigation robot vacuum cleaner with 4000Pa suction power, automatic mop washing, and mobile app scheduling.",
        price: 24999,
        offerPrice: 19999,
        category: "Home Appliances",
        brand: "CleanMate",
        stock: 15,
        featured: true,
        images: [
            {
                public_id: "sample_robotvacuum",
                url: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&auto=format&fit=crop&q=80",
            },
        ],
        categoryDetails: {
            applianceType: "Robotic Vacuum Cleaner",
            model: "RoboSweep X1",
            capacity: "400ml Dustbin + 300ml Water Tank",
            powerConsumption: "50 Watts",
            energyRating: "5 Star",
            warranty: "1 Year Warranty",
            color: "White & Glossy Black",
        },
    },
];

import Category from "../models/Category.js";
import { ensurePermanentAdmin } from "./initAdmin.js";
import { electronicsCategories } from "./syncCategories.js";

const sampleCategories = electronicsCategories;

const seedDB = async () => {
    try {
        await connectDB();
        await ensurePermanentAdmin();

        const catCount = await Category.countDocuments();
        if (catCount === 0) {
            await Category.insertMany(sampleCategories);
            console.log("Database seeded with sample categories!");
        }

        const count = await Product.countDocuments();
        if (count === 0) {
            await Product.insertMany(sampleProducts);
            console.log("Database seeded with initial sample products!");
        } else {
            console.log(`Database already has ${count} products.`);
        }
        process.exit(0);
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

if (process.argv[1] && process.argv[1].endsWith("seed.js")) {
    seedDB();
}


