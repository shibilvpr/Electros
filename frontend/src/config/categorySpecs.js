// Configuration-driven dynamic product specification definitions per category
export const CATEGORY_SPECIFICATIONS = {
    Headphones: [
        {
            name: "connectivity",
            label: "Connectivity",
            type: "select",
            required: true,
            options: ["Bluetooth", "Wired", "Both"],
        },
        {
            name: "driverSize",
            label: "Driver Size",
            type: "number",
            unit: "mm",
            required: true,
            placeholder: "e.g. 40",
            min: 1,
        },
        {
            name: "batteryLife",
            label: "Battery Life",
            type: "number",
            unit: "hours",
            required: true,
            placeholder: "e.g. 40",
            min: 0,
        },
        {
            name: "bluetoothVersion",
            label: "Bluetooth Version",
            type: "text",
            placeholder: "e.g. Bluetooth 5.3",
        },
        {
            name: "noiseCancellation",
            label: "Noise Cancellation",
            type: "select",
            options: ["Yes", "No"],
        },
        {
            name: "microphone",
            label: "Microphone",
            type: "checkbox",
            checkboxLabel: "Built-in Voice Microphone Included",
        },
        {
            name: "warranty",
            label: "Warranty",
            type: "text",
            required: true,
            placeholder: "e.g. 1 Year Manufacturer",
        },
    ],

    Mobiles: [
        {
            name: "displaySize",
            label: "Display Size",
            type: "number",
            unit: "inches",
            step: "0.1",
            required: true,
            placeholder: "e.g. 6.7",
            min: 1,
        },
        {
            name: "ram",
            label: "RAM",
            type: "select",
            required: true,
            options: ["4GB", "6GB", "8GB", "12GB", "16GB", "24GB"],
        },
        {
            name: "storage",
            label: "Storage",
            type: "select",
            required: true,
            options: ["64GB", "128GB", "256GB", "512GB", "1TB"],
        },
        {
            name: "processor",
            label: "Processor",
            type: "text",
            required: true,
            placeholder: "e.g. Snapdragon 8 Gen 3 / A18 Pro",
        },
        {
            name: "batteryCapacity",
            label: "Battery Capacity",
            type: "number",
            unit: "mAh",
            required: true,
            placeholder: "e.g. 5000",
            min: 500,
        },
        {
            name: "frontCamera",
            label: "Front Camera",
            type: "text",
            unit: "MP",
            placeholder: "e.g. 12 MP",
        },
        {
            name: "rearCamera",
            label: "Rear Camera",
            type: "text",
            placeholder: "e.g. 50 MP Triple Camera",
        },
        {
            name: "operatingSystem",
            label: "Operating System",
            type: "select",
            required: true,
            options: ["Android 15", "Android 14", "iOS 18", "iOS 17", "Other"],
        },
    ],

    Laptops: [
        {
            name: "processor",
            label: "Processor",
            type: "text",
            required: true,
            placeholder: "e.g. Apple M3 / Intel Core i7",
        },
        {
            name: "ram",
            label: "RAM",
            type: "select",
            required: true,
            options: ["8GB", "16GB", "32GB", "64GB", "128GB"],
        },
        {
            name: "storageType",
            label: "Storage Type",
            type: "select",
            required: true,
            options: ["NVMe SSD", "SATA SSD", "HDD", "SSD + HDD"],
        },
        {
            name: "storageCapacity",
            label: "Storage Capacity",
            type: "select",
            required: true,
            options: ["256GB", "512GB", "1TB", "2TB", "4TB"],
        },
        {
            name: "graphicsCard",
            label: "Graphics Card",
            type: "text",
            placeholder: "e.g. NVIDIA RTX 4060 / Integrated",
        },
        {
            name: "displaySize",
            label: "Display Size",
            type: "number",
            unit: "inches",
            step: "0.1",
            required: true,
            placeholder: "e.g. 15.6",
            min: 8,
        },
        {
            name: "operatingSystem",
            label: "Operating System",
            type: "select",
            options: ["Windows 11", "macOS", "Linux", "ChromeOS", "DOS"],
        },
        {
            name: "batteryCapacity",
            label: "Battery Capacity",
            type: "number",
            unit: "Wh",
            placeholder: "e.g. 75",
            min: 10,
        },
    ],

    Refrigerators: [
        {
            name: "capacity",
            label: "Capacity",
            type: "number",
            unit: "litres",
            required: true,
            placeholder: "e.g. 650",
            min: 50,
        },
        {
            name: "doorType",
            label: "Door Type",
            type: "select",
            required: true,
            options: ["Single Door", "Double Door", "Side-by-Side", "French Door"],
        },
        {
            name: "energyRating",
            label: "Energy Rating",
            type: "select",
            required: true,
            options: ["5 Star", "4 Star", "3 Star", "2 Star"],
        },
        {
            name: "compressorType",
            label: "Compressor Type",
            type: "select",
            options: ["Digital Inverter", "Smart Inverter", "Normal Compressor"],
        },
        {
            name: "defrostType",
            label: "Defrost Type",
            type: "select",
            options: ["Frost Free", "Direct Cool", "Auto Defrost"],
        },
        {
            name: "dimensions",
            label: "Dimensions",
            type: "text",
            placeholder: "e.g. 91 x 72 x 178 cm",
        },
    ],

    "Washing Machines": [
        {
            name: "capacity",
            label: "Capacity",
            type: "number",
            unit: "kg",
            step: "0.5",
            required: true,
            placeholder: "e.g. 8",
            min: 1,
        },
        {
            name: "loadType",
            label: "Load Type",
            type: "select",
            required: true,
            options: ["Front Load", "Top Load", "Semi-Automatic"],
        },
        {
            name: "spinSpeed",
            label: "Spin Speed",
            type: "number",
            unit: "RPM",
            required: true,
            placeholder: "e.g. 1400",
            min: 200,
        },
        {
            name: "energyRating",
            label: "Energy Rating",
            type: "select",
            required: true,
            options: ["5 Star", "4 Star", "3 Star"],
        },
        {
            name: "washPrograms",
            label: "Wash Programs",
            type: "multiselect",
            options: ["Quick Wash", "Delicate", "Heavy Duty", "Steam Care", "Eco Wash", "Allergen Free"],
        },
        {
            name: "dimensions",
            label: "Dimensions",
            type: "text",
            placeholder: "e.g. 60 x 55 x 85 cm",
        },
    ],

    "Air Conditioners": [
        {
            name: "capacity",
            label: "Capacity",
            type: "select",
            unit: "Ton",
            required: true,
            options: ["1.0 Ton", "1.5 Ton", "2.0 Ton", "2.5 Ton"],
        },
        {
            name: "energyRating",
            label: "Energy Rating",
            type: "select",
            required: true,
            options: ["5 Star", "4 Star", "3 Star"],
        },
        {
            name: "inverterTechnology",
            label: "Inverter Technology",
            type: "checkbox",
            checkboxLabel: "Variable Speed Dual / Smart Inverter Compressor",
        },
        {
            name: "coolingType",
            label: "Cooling Type",
            type: "select",
            options: ["Split AC", "Window AC", "Tower / Cassette AC"],
        },
        {
            name: "roomCoverage",
            label: "Room Coverage",
            type: "text",
            unit: "sq. ft",
            placeholder: "e.g. 150 - 180",
        },
        {
            name: "refrigerantType",
            label: "Refrigerant Type",
            type: "select",
            options: ["R32 Eco-Friendly", "R410A", "R290"],
        },
    ],

    "Kitchen Appliances": [
        {
            name: "applianceType",
            label: "Appliance Type",
            type: "select",
            required: true,
            options: [
                "Mixer Grinder",
                "Microwave Oven",
                "Electric Oven",
                "Coffee Machine",
                "Air Fryer",
                "Induction Cooktop",
                "Dishwasher",
                "Other",
            ],
        },
        {
            name: "power",
            label: "Power",
            type: "number",
            unit: "watts",
            required: true,
            placeholder: "e.g. 750",
            min: 50,
        },
        {
            name: "capacity",
            label: "Capacity",
            type: "text",
            placeholder: "e.g. 1.5 Litres / 32 Litres / 70 Litres",
        },
        {
            name: "material",
            label: "Material",
            type: "text",
            placeholder: "e.g. Stainless Steel / Tempered Glass",
        },
        {
            name: "functions",
            label: "Supported Functions",
            type: "multiselect",
            options: ["Grinding", "Baking", "Grilling", "Convection", "Espresso Brew", "Steaming", "Auto Clean"],
        },
        {
            name: "voltage",
            label: "Voltage",
            type: "text",
            unit: "V",
            placeholder: "e.g. 220-240",
        },
    ],

    Computers: [
        { name: "processor", label: "Processor", type: "text", required: true, placeholder: "e.g. Intel Core i9 / Ryzen 9" },
        { name: "ram", label: "RAM", type: "select", required: true, options: ["16GB", "32GB", "64GB", "128GB"] },
        { name: "storageCapacity", label: "Storage", type: "text", required: true, placeholder: "e.g. 1TB NVMe SSD" },
        { name: "graphicsCard", label: "Graphics Card", type: "text", placeholder: "e.g. RTX 4080 16GB" },
        { name: "connectivity", label: "Connectivity Ports", type: "multiselect", options: ["Wi-Fi 7", "Wi-Fi 6E", "2.5G LAN", "Thunderbolt 4", "HDMI 2.1", "USB-C"] },
        { name: "warranty", label: "Warranty", type: "text", placeholder: "e.g. 3 Years On-Site" },
    ],

    Televisions: [
        { name: "displaySize", label: "Screen Size", type: "number", unit: "inches", required: true, placeholder: "e.g. 55" },
        { name: "panelType", label: "Panel Type", type: "select", required: true, options: ["OLED", "QLED", "4K LED", "Mini-LED"] },
        { name: "resolution", label: "Resolution", type: "select", required: true, options: ["4K Ultra HD", "8K Ultra HD", "Full HD"] },
        { name: "refreshRate", label: "Refresh Rate", type: "number", unit: "Hz", placeholder: "e.g. 120" },
        { name: "smartTv", label: "Smart OS", type: "checkbox", checkboxLabel: "Smart TV Platform with Voice Remote" },
        { name: "audioOutput", label: "Audio Output", type: "number", unit: "watts", placeholder: "e.g. 40" },
    ],

    Smartwatches: [
        { name: "displaySize", label: "Case Size", type: "number", unit: "mm", required: true, placeholder: "e.g. 44" },
        { name: "batteryLife", label: "Battery Life", type: "number", unit: "hours", required: true, placeholder: "e.g. 48" },
        { name: "compatibility", label: "Compatibility", type: "select", options: ["Android & iOS", "Android Only", "iOS Only"] },
        { name: "waterResistance", label: "Water Resistance", type: "checkbox", checkboxLabel: "5ATM / IP68 Swim-Proof Rating" },
        { name: "sensors", label: "Health Sensors", type: "multiselect", options: ["Heart Rate", "SpO2", "ECG", "Sleep Tracking", "GPS"] },
    ],

    "Electronic Accessories": [
        { name: "accessoryType", label: "Accessory Type", type: "text", required: true, placeholder: "e.g. GaN Charger / Power Bank / Dock" },
        { name: "power", label: "Power Output", type: "number", unit: "watts", placeholder: "e.g. 100" },
        { name: "connectivity", label: "Connectors", type: "multiselect", options: ["USB-C PD", "USB-A", "HDMI", "Thunderbolt", "Wireless MagSafe"] },
        { name: "warranty", label: "Warranty", type: "text", required: true, placeholder: "e.g. 1 Year Replacement" },
    ],
};

// Default generic configuration when an admin picks a custom category not listed above
export const DEFAULT_SPEC_FIELDS = [
    { name: "model", label: "Model / Variant", type: "text", required: true, placeholder: "e.g. Pro X2026" },
    { name: "material", label: "Build / Material", type: "text", placeholder: "e.g. Aluminum / ABS" },
    { name: "color", label: "Color", type: "text", placeholder: "e.g. Matte Black" },
    { name: "warranty", label: "Warranty", type: "text", placeholder: "e.g. 1 Year Manufacturer" },
];

export const getSpecFieldsForCategory = (category) => {
    if (!category) return [];
    if (CATEGORY_SPECIFICATIONS[category]) return CATEGORY_SPECIFICATIONS[category];

    // Case-insensitive match helper
    const normalizedKey = Object.keys(CATEGORY_SPECIFICATIONS).find(
        (k) => k.toLowerCase() === String(category).trim().toLowerCase()
    );
    return normalizedKey ? CATEGORY_SPECIFICATIONS[normalizedKey] : DEFAULT_SPEC_FIELDS;
};

// Validates required specification fields cleanly and returns { isValid, errors }
export const validateCategorySpecifications = (category, attributes = {}) => {
    const fields = getSpecFieldsForCategory(category);
    const errors = {};

    fields.forEach((field) => {
        if (!field.required) return;
        const val = attributes[field.name];
        if (field.type === "multiselect") {
            if (!Array.isArray(val) || val.length === 0) {
                errors[field.name] = `Select at least one ${field.label.toLowerCase()}.`;
            }
        } else if (field.type === "checkbox") {
            if (!val) {
                errors[field.name] = `${field.label} must be enabled.`;
            }
        } else if (val === undefined || val === null || String(val).trim() === "") {
            errors[field.name] = `${field.label} is required.`;
        }
    });

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};

// Formats specification key/value pairs neatly for ProductDetails
export const formatSpecificationEntries = (category, rawSpecs = {}) => {
    if (!rawSpecs || typeof rawSpecs !== "object") return [];
    const schemaFields = getSpecFieldsForCategory(category);
    const fieldMap = new Map(schemaFields.map((f) => [f.name, f]));

    return Object.entries(rawSpecs)
        .filter(([, val]) => {
            if (Array.isArray(val)) return val.length > 0;
            if (typeof val === "boolean") return true;
            return val !== undefined && val !== null && String(val).trim() !== "";
        })
        .map(([key, val]) => {
            const schema = fieldMap.get(key);
            const label = schema
                ? schema.label
                : key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()).trim();

            let displayValue;
            if (typeof val === "boolean") {
                displayValue = val ? "Yes" : "No";
            } else if (Array.isArray(val)) {
                displayValue = val.join(", ");
            } else {
                const rawStr = String(val).trim();
                const hasUnitAlready =
                    schema?.unit && rawStr.toLowerCase().includes(schema.unit.toLowerCase());
                displayValue =
                    schema?.unit && !hasUnitAlready ? `${rawStr} ${schema.unit}` : rawStr;
            }

            return {
                key,
                label,
                value: displayValue,
            };
        });
};
