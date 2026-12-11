// Curated high-resolution multi-photo catalog for Electros Electronics & Home Appliances
export const fallbackProducts = [
    // ── Mobiles ───────────────────────────────────────────────────────────────
    {
        _id: "prod_mobiles_1",
        name: "Aura Phone 15 Pro Max 5G",
        category: "Mobiles",
        brand: "Aura Mobile",
        sku: "AM-15P-256",
        rating: 4.9,
        reviewsCount: 540,
        stock: 24,
        description: "Titanium chassis with 6.7-inch Super Retina XDR OLED display, Pro camera system with 5x optical zoom, and ultra-fast A-Series Bionic chip.",
        price: 129900,
        offerPrice: 119900,
        optionsLabel: "Storage / Color",
        options: ["256GB Natural Titanium", "512GB Blue Titanium", "1TB Black Titanium"],
        tags: ["Mobiles", "Smartphones", "5G", "OLED", "Titanium"],
        images: [
            { url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=900&auto=format&fit=crop&q=80" },
        ],
        categoryDetails: {
            productType: "Flagship 5G Smartphone",
            model: "15 Pro Max",
            displaySize: "6.7 Inch Super Retina OLED 120Hz",
            batteryCapacity: "4422 mAh (All-Day Battery)",
            connectivity: "5G, Wi-Fi 6E, Bluetooth 5.3",
            warranty: "1 Year AppleCare / Brand Warranty",
        },
    },

    // ── Laptops ───────────────────────────────────────────────────────────────
    {
        _id: "prod_laptops_1",
        name: "Zenith Pro 16 Ultrabook M3",
        category: "Laptops",
        brand: "Zenith Tech",
        sku: "ZT-LP-1601",
        rating: 4.9,
        reviewsCount: 382,
        stock: 16,
        description: "Precision CNC aluminum unibody with 16.2-inch Liquid Retina XDR display, 36GB unified memory, and up to 22 hours of battery performance.",
        price: 199900,
        offerPrice: 184900,
        optionsLabel: "Processor / RAM",
        options: ["M3 Pro (18GB / 512GB)", "M3 Pro (36GB / 1TB)", "M3 Max (64GB / 2TB)"],
        tags: ["Laptops", "Ultrabook", "M3 Chip", "Liquid Retina", "Professional"],
        images: [
            { url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=900&auto=format&fit=crop&q=80" },
        ],
        categoryDetails: {
            productType: "Professional Ultrabook",
            model: "Zenith Pro 16",
            displaySize: "16.2 Inch Liquid Retina XDR (3456x2234)",
            batteryCapacity: "100Wh (22 Hours)",
            connectivity: "Wi-Fi 6E, Thunderbolt 4, HDMI",
            warranty: "2 Years On-Site Warranty",
        },
    },

    // ── Computers ─────────────────────────────────────────────────────────────
    {
        _id: "prod_comp_1",
        name: "Studio Workstation Tower & 4K Display",
        category: "Computers",
        brand: "CoreForge",
        sku: "CF-WS-9900",
        rating: 4.8,
        reviewsCount: 145,
        stock: 11,
        description: "Liquid-cooled professional workstation engineered for 3D rendering, machine learning, and video editing with RTX 4080 and 64GB DDR5 RAM.",
        price: 249000,
        offerPrice: 229000,
        optionsLabel: "Configuration",
        options: ["Core i7 / 32GB / RTX 4070", "Core i9 / 64GB / RTX 4080", "Threadripper / 128GB / RTX 4090"],
        tags: ["Computers", "Workstation", "Desktop", "RTX 4080", "Liquid Cooled"],
        images: [
            { url: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=900&auto=format&fit=crop&q=80" },
        ],
        categoryDetails: {
            productType: "Desktop Workstation",
            model: "CoreForge Pro Titan",
            connectivity: "Dual 2.5G LAN, Wi-Fi 7, USB4",
            warranty: "3 Years Comprehensive Hardware Warranty",
        },
    },

    // ── Televisions ───────────────────────────────────────────────────────────
    {
        _id: "prod_tv_1",
        name: "65-Inch Ultra HD 4K OLED Smart TV",
        category: "Televisions",
        brand: "VividVision",
        sku: "VV-TV-65OLED",
        rating: 4.9,
        reviewsCount: 310,
        stock: 14,
        description: "Self-lit OLED pixels with infinite contrast, Dolby Vision IQ, Dolby Atmos soundbar integration, 120Hz VRR gaming mode, and hands-free voice control.",
        price: 154900,
        offerPrice: 139900,
        optionsLabel: "Screen Size",
        options: ["55-Inch OLED 4K", "65-Inch OLED 4K", "77-Inch OLED 4K Gallery"],
        tags: ["Televisions", "OLED", "4K", "Dolby Atmos", "Smart TV"],
        images: [
            { url: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1577979749830-f1d742b96791?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1461151304267-38535e780c79?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=900&auto=format&fit=crop&q=80" },
        ],
        categoryDetails: {
            productType: "OLED 4K Smart TV",
            model: "VividVision Cinema 65",
            displaySize: "65 Inch 4K UHD (3840x2160)",
            connectivity: "HDMI 2.1 x4, eARC, Wi-Fi 6, Bluetooth 5.2",
            warranty: "3 Years Panel & Board Warranty",
        },
    },

    // ── Refrigerators ─────────────────────────────────────────────────────────
    {
        _id: "6b06f497e57a2ab8f4b86dad",
        name: "FrostCraft 580L Multi-Door Inverter Refrigerator",
        category: "Refrigerators",
        brand: "FrostCraft",
        sku: "FC-RF-580L",
        rating: 4.8,
        reviewsCount: 198,
        stock: 9,
        description: "580 Liters French door refrigerator with dual inverter cooling, humidity-controlled crisper, convertible chill zone, and deodorizing filter.",
        price: 89900,
        offerPrice: 79900,
        optionsLabel: "Capacity / Color",
        options: ["450L Matte Black", "580L Inox Silver French Door", "650L Smart Glass Door"],
        tags: ["Refrigerators", "Home Appliances", "Inverter", "French Door", "Frost Free"],
        images: [
            { url: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1536353284924-9240ccfc426e?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=900&auto=format&fit=crop&q=80" },
        ],
        categoryDetails: {
            productType: "Multi-Door Refrigerator",
            model: "FrostCraft French 580",
            capacity: "580 Litres Net Capacity",
            energyRating: "5 Star Energy Rated Inverter",
            warranty: "10 Years Inverter Compressor Warranty",
        },
    },

    // ── Washing Machines ──────────────────────────────────────────────────────
    {
        _id: "prod_wash_1",
        name: "AI Front Load Smart Washing Machine 9KG",
        category: "Washing Machines",
        brand: "PureSpin",
        sku: "PS-WM-9000",
        rating: 4.9,
        reviewsCount: 275,
        stock: 12,
        description: "Direct drive inverter motor with AI fabric sensing, steam allergen wash, 1400 RPM spin speed, Wi-Fi remote diagnostics, and whisper-quiet operation.",
        price: 52000,
        offerPrice: 44900,
        optionsLabel: "Drum Capacity",
        options: ["8.0 KG Standard", "9.0 KG Steam Wash", "10.5 KG Washer + Dryer Combo"],
        tags: ["Washing Machines", "Home Appliances", "Front Load", "AI Sensor", "Inverter"],
        images: [
            { url: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=900&auto=format&fit=crop&q=80" },
        ],
        categoryDetails: {
            productType: "Front Load Washer",
            model: "PureSpin AI 9KG",
            powerConsumption: "A+++ Energy Efficiency rating",
            spinSpeed: "1400 RPM High Efficiency",
            warranty: "10 Years Motor Guarantee",
        },
    },

    // ── Air Conditioners ──────────────────────────────────────────────────────
    {
        _id: "prod_ac_1",
        name: "1.5 Ton 5 Star Dual Inverter Split AC",
        category: "Air Conditioners",
        brand: "AeroCool",
        sku: "AC-SP-1505",
        rating: 4.8,
        reviewsCount: 334,
        stock: 15,
        description: "Copper condenser with Ocean Black anti-corrosion protection, convertible 6-in-1 cooling modes, PM 2.5 air purification filter, and Wi-Fi Smart Control.",
        price: 48900,
        offerPrice: 41500,
        optionsLabel: "Tonnage / Star Rating",
        options: ["1.0 Ton 5-Star Split", "1.5 Ton 5-Star Dual Inverter", "2.0 Ton 5-Star Commercial Heavy"],
        tags: ["Air Conditioners", "Dual Inverter", "Copper", "5 Star", "Home Appliances"],
        images: [
            { url: "https://images.unsplash.com/photo-1614633833026-072044813589?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=900&auto=format&fit=crop&q=80" },
        ],
        categoryDetails: {
            productType: "Split Inverter AC",
            model: "AeroCool Dual Inverter 1.5T",
            powerConsumption: "5-Star High BEE Rating (820 kWh/yr)",
            refrigerant: "Eco-Friendly R32 Gas",
            warranty: "10 Years Compressor Warranty",
        },
    },

    // ── Kitchen Appliances ───────────────────────────────────────────────────
    {
        _id: "6b06f497e57a2ab8f4b86dae",
        name: "ChefMaster 32L Smart Inverter Microwave Oven",
        category: "Kitchen Appliances",
        brand: "ChefMaster",
        sku: "CM-MW-32L",
        rating: 4.8,
        reviewsCount: 142,
        stock: 15,
        description: "Built-in smart inverter microwave oven with sensor reheat, quartz grill heater, 251 auto-cook menus, and ceramic enamel cavity.",
        price: 24900,
        offerPrice: 19900,
        optionsLabel: "Finish",
        options: ["Stainless Steel & Smoked Glass", "Obsidian Matte Black"],
        tags: ["Kitchen Appliances", "Microwave", "Built-In", "Inverter"],
        images: [
            { url: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=900&auto=format&fit=crop&q=80" },
        ],
        categoryDetails: {
            productType: "Built-In Microwave Oven",
            capacity: "32 Litres",
            powerConsumption: "1200 Watts Inverter",
            warranty: "2 Years Comprehensive Warranty",
        },
    },
    {
        _id: "6b06f497e57a2ab8f4b86daf",
        name: "ChefMaster 70L Built-In Digital Convection Oven",
        category: "Kitchen Appliances",
        brand: "ChefMaster",
        sku: "CM-OV-70L",
        rating: 4.9,
        reviewsCount: 167,
        stock: 12,
        description: "High-capacity 70L digital convection oven suite featuring 3D hot air circulation, triple-glazed cool-touch glass door, and rotisserie.",
        price: 49900,
        offerPrice: 42900,
        optionsLabel: "Finish",
        options: ["Brushed Steel Suite", "Matte Black Trim"],
        tags: ["Kitchen Appliances", "Convection Oven", "Built-In", "Rotisserie"],
        images: [
            { url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=900&auto=format&fit=crop&q=80" },
        ],
        categoryDetails: {
            productType: "Built-In Convection Oven",
            capacity: "70 Litres",
            functions: "Convection, Grill, Rotisserie, Defrost",
            warranty: "3 Years Comprehensive Warranty",
        },
    },
    {
        _id: "6b06f497e57a2ab8f4b86db0",
        name: "Aura Barista Pro Espresso & Steam Coffee Machine",
        category: "Kitchen Appliances",
        brand: "Aura",
        sku: "AR-CM-15B",
        rating: 4.9,
        reviewsCount: 210,
        stock: 18,
        description: "Commercial-grade 15-bar Italian pump espresso machine with integrated conical burr grinder, micro-foam steam wand, and precision PID temperature control.",
        price: 28900,
        offerPrice: 24900,
        optionsLabel: "Colorway",
        options: ["Brushed Stainless Steel", "Matte Black & Brass"],
        tags: ["Kitchen Appliances", "Coffee Machine", "Espresso", "Barista"],
        images: [
            { url: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=900&auto=format&fit=crop&q=80" },
        ],
        categoryDetails: {
            productType: "Espresso & Steam Machine",
            pressure: "15 Bar Italian High Pressure Pump",
            powerConsumption: "1450 Watts ThermoBlock",
            warranty: "2 Years Brand Warranty",
        },
    },
    {
        _id: "6b06f497e57a2ab8f4b86db1",
        name: "KitchenPro 750W Heavy Duty Multi-Jar Mixer Grinder",
        category: "Kitchen Appliances",
        brand: "KitchenPro",
        sku: "KP-MG-750X",
        rating: 4.7,
        reviewsCount: 298,
        stock: 22,
        description: "Heavy-duty 100% copper wound 750W motor with 3 stainless steel jars, razor-sharp hardened stainless blades, and overload protection safety switch.",
        price: 9900,
        offerPrice: 7490,
        optionsLabel: "Jar Configuration",
        options: ["3 Jars Standard", "4 Jars with Juicer Extractor", "Chef Master Edition"],
        tags: ["Kitchen Appliances", "Mixer Grinder", "750 Watts", "Stainless Steel"],
        images: [
            { url: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=900&auto=format&fit=crop&q=80" },
        ],
        categoryDetails: {
            productType: "Heavy Duty Mixer Grinder",
            powerConsumption: "750 Watts (100% Copper Motor)",
            capacity: "1.5L Wet, 1.0L Dry, 0.4L Chutney",
            warranty: "5 Years Motor Warranty",
        },
    },

    // ── Headphones ────────────────────────────────────────────────────────────
    {
        _id: "prod_head_1",
        name: "Japan Green ANC Studio Headphones",
        category: "Headphones",
        brand: "Electros Audio",
        sku: "EL-ANC-9801",
        rating: 4.9,
        reviewsCount: 312,
        stock: 18,
        description: "Silk and linen blend finish with hybrid active noise cancellation, high-fidelity 40mm neodymium drivers, and ultra-long 40-hour battery life with rapid charging.",
        price: 39900,
        offerPrice: 29900,
        optionsLabel: "Audio Edition",
        options: ["Standard ANC", "Studio Wireless", "Hi-Res Master", "Signature Green"],
        tags: ["Headphones", "Noise Cancelling", "Hi-Res Audio", "Over-Ear"],
        images: [
            { url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=900&auto=format&fit=crop&q=80" },
        ],
        categoryDetails: {
            productType: "Over-Ear ANC Headphones",
            model: "Japan Green Edition v2",
            color: "Deep Forest & Gold",
            connectivity: "Bluetooth 5.3 + 3.5mm Aux",
            batteryCapacity: "40 Hours Playback",
            warranty: "2 Years International Warranty",
        },
    },

    // ── Smartwatches ──────────────────────────────────────────────────────────
    {
        _id: "prod_sw_1",
        name: "Black to Basic Smartwatch 2.0",
        category: "Smartwatches",
        brand: "Vibe Tech",
        sku: "VB-SW-4412",
        rating: 4.8,
        reviewsCount: 245,
        stock: 35,
        description: "AMOLED curved 1.96-inch retina display with real-time biometric heart rate monitoring, built-in dual-band GPS tracking, and 14-day standby battery.",
        price: 15000,
        offerPrice: 12900,
        optionsLabel: "Strap / Size",
        options: ["41 mm Silicone", "45 mm Classic", "45 mm Sport Loop", "Milanese Loop"],
        tags: ["Smartwatches", "Fitness", "AMOLED", "GPS", "Biometrics"],
        images: [
            { url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1510017803434-a899398421b3?w=900&auto=format&fit=crop&q=80" },
        ],
        categoryDetails: {
            productType: "Smartwatch",
            model: "Basic 2.0 AMOLED",
            color: "Midnight Black",
            displaySize: "1.96 Inch Curved AMOLED",
            batteryCapacity: "450mAh (14 Days)",
            connectivity: "Bluetooth 5.2, GPS",
            warranty: "1 Year Official Warranty",
        },
    },

    // ── Electronic Accessories ────────────────────────────────────────────────
    {
        _id: "prod_acc_1",
        name: "100W GaN Fast Charger & Desktop Hub",
        category: "Electronic Accessories",
        brand: "HyperCharge",
        sku: "HC-GAN-100W",
        rating: 4.9,
        reviewsCount: 420,
        stock: 40,
        description: "Gallium Nitride (GaN III) fast desktop charging station with 3x USB-C PD 3.0 ports, 1x USB-A QC 4+, surge protection, and ultra-compact form factor.",
        price: 6990,
        offerPrice: 4990,
        optionsLabel: "Color / Plug Type",
        options: ["Matte Black (EU/US)", "Milk White (EU/US)", "Titanium Gray (Universal)"],
        tags: ["Electronic Accessories", "Fast Charger", "GaN", "100W", "USB-C"],
        images: [
            { url: "https://images.unsplash.com/photo-1544652478-6653e09f18a2?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=900&auto=format&fit=crop&q=80" },
            { url: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=900&auto=format&fit=crop&q=80" },
        ],
        categoryDetails: {
            productType: "GaN Fast Charger Station",
            model: "HyperCharge Pro 100W",
            connectivity: "USB-C x3, USB-A x1",
            powerConsumption: "100W Max Total Output",
            warranty: "2 Years Replacement Guarantee",
        },
    },
];

/**
 * Normalizes product images to ensure any product displayed in the gallery has
 * at least 4 photos, using companion perspectives if fewer are provided.
 */
export const getNormalizedImages = (product) => {
    if (!product) return [];

    let rawList = [];
    if (Array.isArray(product.images) && product.images.length > 0) {
        rawList = product.images.map((img) => (typeof img === "string" ? img : img.url)).filter(Boolean);
    }

    // If already has 4 or more images, return them
    if (rawList.length >= 4) return rawList;

    // Check if product is in fallback list to reuse its curated 4 images
    const fallbackMatch = fallbackProducts.find((p) => p._id === product._id || p.name === product.name);
    if (fallbackMatch && fallbackMatch.images && fallbackMatch.images.length >= 4) {
        return fallbackMatch.images.map((img) => img.url);
    }

    // If 1-3 images, generate companion angles
    if (rawList.length > 0) {
        const primary = rawList[0];
        const companionList = [...rawList];

        // Generic high-res aesthetic tech / gadget companions
        const fillerImages = [
            "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=900&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=900&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=900&auto=format&fit=crop&q=80",
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=80",
        ];

        for (let i = 0; i < fillerImages.length && companionList.length < 4; i++) {
            if (!companionList.includes(fillerImages[i])) {
                companionList.push(fillerImages[i]);
            }
        }
        return companionList;
    }

    return [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=900&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=900&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=900&auto=format&fit=crop&q=80",
    ];
};
