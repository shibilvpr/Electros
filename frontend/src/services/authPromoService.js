// Default curated promotional slides for Login & Sign Up center showcase
export const defaultAuthPromoSlides = [
    {
        id: "promo_1",
        badge: "Flagship Mobiles & Audio",
        tagline: "Smart Gear, Delivered Fast",
        subtitle: "Flagship smartphones, studio headphones & smartwatches",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
    },
    {
        id: "promo_2",
        badge: "Laptops & Computing",
        tagline: "Pro Performance & Displays",
        subtitle: "Ultrabooks, workstations & high-refresh 4K gaming monitors",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&auto=format&fit=crop&q=80",
    },
    {
        id: "promo_3",
        badge: "Smart Home & Appliances",
        tagline: "Modern Living Simplified",
        subtitle: "Inverter ACs, smart refrigerators, washers & kitchen tech",
        image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80",
    },
];

const STORAGE_KEY = "electros_auth_promo_slides";

/**
 * Returns the currently active promo slides from localStorage or default list
 */
export const getAuthPromoSlides = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) {
                return parsed;
            }
        }
    } catch (e) {
        console.warn("Could not read auth promo slides from storage:", e);
    }
    return defaultAuthPromoSlides;
};

/**
 * Persists updated slides to storage and broadcasts an update event
 */
export const saveAuthPromoSlides = (slides) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(slides));
        // Broadcast custom event so all open tabs and components update immediately
        window.dispatchEvent(new Event("auth_promo_slides_updated"));
        return { success: true, slides };
    } catch (e) {
        console.error("Failed to save auth promo slides:", e);
        return { success: false, message: e.message };
    }
};

/**
 * Resets to default curated slides
 */
export const resetAuthPromoSlides = () => {
    try {
        localStorage.removeItem(STORAGE_KEY);
        window.dispatchEvent(new Event("auth_promo_slides_updated"));
        return { success: true, slides: defaultAuthPromoSlides };
    } catch (e) {
        return { success: false, message: e.message };
    }
};
