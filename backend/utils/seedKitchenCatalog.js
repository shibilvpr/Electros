import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "../models/Product.js";

dotenv.config();

const kitchenCatalog = [
    {
        name: "FrostCraft 580L Multi-Door Inverter Refrigerator",
        description: "580 Liters French door refrigerator with dual inverter cooling, humidity-controlled crisper, convertible chill zone, and deodorizing filter.",
        price: 89900,
        offerPrice: 79900,
        category: "Refrigerators",
        brand: "FrostCraft",
        stock: 9,
        featured: true,
        images: [
            {
                public_id: "frostcraft_fridge",
                url: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=900&auto=format&fit=crop&q=80",
            },
        ],
        categoryDetails: {
            productType: "Multi-Door Refrigerator",
            capacity: "580 Litres Net Capacity",
            energyRating: "5 Star Energy Rated Inverter",
            warranty: "10 Years Inverter Compressor Warranty",
        },
    },
    {
        name: "ChefMaster 32L Smart Inverter Microwave Oven",
        description: "Built-in smart inverter microwave oven with sensor reheat, quartz grill heater, 251 auto-cook menus, and ceramic enamel cavity.",
        price: 24900,
        offerPrice: 19900,
        category: "Kitchen Appliances",
        brand: "ChefMaster",
        stock: 15,
        featured: true,
        images: [
            {
                public_id: "chefmaster_microwave",
                url: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=900&auto=format&fit=crop&q=80",
            },
        ],
        categoryDetails: {
            productType: "Built-In Microwave Oven",
            capacity: "32 Litres",
            powerConsumption: "1200 Watts Inverter",
            warranty: "2 Years Comprehensive Warranty",
        },
    },
    {
        name: "ChefMaster 70L Built-In Digital Convection Oven",
        description: "High-capacity 70L digital convection oven suite featuring 3D hot air circulation, triple-glazed cool-touch glass door, and rotisserie.",
        price: 49900,
        offerPrice: 42900,
        category: "Kitchen Appliances",
        brand: "ChefMaster",
        stock: 12,
        featured: true,
        images: [
            {
                public_id: "chefmaster_oven",
                url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=900&auto=format&fit=crop&q=80",
            },
        ],
        categoryDetails: {
            productType: "Built-In Convection Oven",
            capacity: "70 Litres",
            functions: "Convection, Grill, Rotisserie, Defrost",
            warranty: "3 Years Comprehensive Warranty",
        },
    },
    {
        name: "Aura Barista Pro Espresso & Steam Coffee Machine",
        description: "Commercial-grade 15-bar Italian pump espresso machine with integrated conical burr grinder, micro-foam steam wand, and precision PID temperature control.",
        price: 28900,
        offerPrice: 24900,
        category: "Kitchen Appliances",
        brand: "Aura",
        stock: 18,
        featured: true,
        images: [
            {
                public_id: "aura_espresso",
                url: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=900&auto=format&fit=crop&q=80",
            },
        ],
        categoryDetails: {
            productType: "Espresso & Steam Machine",
            pressure: "15 Bar Italian High Pressure Pump",
            powerConsumption: "1450 Watts ThermoBlock",
            warranty: "2 Years Brand Warranty",
        },
    },
    {
        name: "KitchenPro 750W Heavy Duty Multi-Jar Mixer Grinder",
        description: "Heavy-duty 100% copper wound 750W motor with 3 stainless steel jars, razor-sharp hardened stainless blades, and overload protection safety switch.",
        price: 9900,
        offerPrice: 7490,
        category: "Kitchen Appliances",
        brand: "KitchenPro",
        stock: 22,
        featured: true,
        images: [
            {
                public_id: "kitchenpro_mixer",
                url: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=900&auto=format&fit=crop&q=80",
            },
        ],
        categoryDetails: {
            productType: "Heavy Duty Mixer Grinder",
            powerConsumption: "750 Watts Copper Motor",
            warranty: "5 Years Motor Warranty",
        },
    },
];

async function run() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for kitchen catalog seeding...");

        const results = [];
        for (const item of kitchenCatalog) {
            const doc = await Product.findOneAndUpdate(
                { name: item.name },
                { $set: item },
                { upsert: true, new: true, setDefaultsOnInsert: true }
            );
            results.push({ id: doc._id.toString(), name: doc.name, price: doc.offerPrice });
        }

        console.log("KITCHEN_SEEDED_SUCCESS:" + JSON.stringify(results));
        process.exit(0);
    } catch (err) {
        console.error("Seeding error:", err);
        process.exit(1);
    }
}

run();
