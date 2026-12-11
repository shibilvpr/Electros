import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
    FiArrowRight,
    FiArrowUpRight,
    FiPlus,
    FiHeadphones,
    FiCpu,
    FiTv,
    FiHome,
    FiAward,
} from "react-icons/fi";
import styles from "./FeaturePromo.module.css";

const SHOWCASE_COLLECTIONS = [
    {
        id: "audio",
        queryCategory: "Headphones",
        shortName: "Audio & Mobiles",
        mainTitle: "Studio Audio & Flagship Mobiles",
        mainDesc:
            "We blend acoustic precision with minimalist hardware to craft timeless sound and daily connectivity.",
        verticalTop: "Mobiles &",
        verticalBottom: "Audio",
        image:
            "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1200&auto=format&fit=crop",
        badgeValue: "Hi-Res",
        badgeLabel: "Acoustics",
        Icon: FiHeadphones,
    },
    {
        id: "kitchen",
        queryCategory: "Kitchen Appliances",
        shortName: "Smart Home",
        mainTitle: "Modern Smart Living Solutions",
        mainDesc:
            "Engineered for modern kitchens and connected homes with 5-star inverter intelligence and precision.",
        verticalTop: "Smart Home",
        verticalBottom: "Appliances",
        image:
            "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1200&auto=format&fit=crop",
        badgeValue: "5-Star",
        badgeLabel: "Inverter",
        Icon: FiHome,
    },
    {
        id: "computing",
        queryCategory: "Laptops",
        shortName: "Pro Computing",
        mainTitle: "Next-Gen Pro Computing Gear",
        mainDesc:
            "High-refresh 4K displays and silent silicon workstations designed for creators, engineers, and power users.",
        verticalTop: "Laptops &",
        verticalBottom: "Displays",
        image:
            "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1200&auto=format&fit=crop",
        badgeValue: "4K",
        badgeLabel: "Silicon",
        Icon: FiCpu,
    },
    {
        id: "cinema",
        queryCategory: "Televisions",
        shortName: "Home Theater",
        mainTitle: "Cinematic OLED & Spatial Sound",
        mainDesc:
            "Self-lit infinite contrast panels and Dolby Atmos soundbars built to turn every wall into a theater.",
        verticalTop: "OLED &",
        verticalBottom: "Cinema",
        image:
            "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=1200&auto=format&fit=crop",
        badgeValue: "Dolby",
        badgeLabel: "Vision",
        Icon: FiTv,
    },
];

const DEFAULT_THUMBS = [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=300&auto=format&fit=crop",
];

const HandDrawnOvalSvg = () => (
    <svg
        className={styles.handOvalSvg}
        viewBox="0 0 185 78"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <path
            d="M 18 46 C 14 20, 68 8, 128 12 C 168 15, 178 34, 166 52 C 150 72, 72 74, 24 62 C 8 58, 12 36, 36 22"
            stroke="#9BA486"
            strokeWidth="2.4"
            strokeLinecap="round"
        />
    </svg>
);

const FeaturePromo = ({ products = [] }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const shouldReduceMotion = useReducedMotion();

    // Auto-rotate showcase collections smoothly unless paused or reduced-motion
    useEffect(() => {
        if (isPaused || shouldReduceMotion) return;
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % SHOWCASE_COLLECTIONS.length);
        }, 6500);
        return () => clearInterval(timer);
    }, [isPaused, shouldReduceMotion]);

    const activeItem = SHOWCASE_COLLECTIONS[activeIndex];

    // Pick the next two collections dynamically for the two vertical side cards
    const sideIndices = [
        (activeIndex + 1) % SHOWCASE_COLLECTIONS.length,
        (activeIndex + 2) % SHOWCASE_COLLECTIONS.length,
    ];

    // Dynamically pull real product thumbnails & counts from DB products
    const { thumbs, totalCountLabel } = useMemo(() => {
        const matched = products.filter((p) => {
            const cat = typeof p.category === "object" ? p.category?.name : p.category;
            return cat && cat.toLowerCase().includes(activeItem.queryCategory.split(" ")[0].toLowerCase());
        });

        const pool = matched.length >= 4 ? matched : products;
        const resolvedThumbs = pool
            .slice(0, 4)
            .map((p) =>
                p.images && p.images.length > 0
                    ? typeof p.images[0] === "string"
                        ? p.images[0]
                        : p.images[0].url
                    : null
            )
            .filter(Boolean);

        while (resolvedThumbs.length < 4) {
            resolvedThumbs.push(DEFAULT_THUMBS[resolvedThumbs.length]);
        }

        const countNum = products.length > 0 ? Math.max(products.length, 12) : 24;
        return {
            thumbs: resolvedThumbs,
            totalCountLabel: `${countNum}+`,
        };
    }, [products, activeItem.queryCategory]);

    const handleCycleNext = () => {
        setActiveIndex((prev) => (prev + 1) % SHOWCASE_COLLECTIONS.length);
    };

    const ActiveCategoryIcon = activeItem.Icon;

    return (
        <section
            className={styles.sectionWrapper}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            aria-label="Fresh Tech Collections Showcase"
        >
            {/* ── Top Asymmetric Editorial Header ── */}
            <div className={styles.headerRow}>
                <div className={styles.headerLeft}>
                    <span className={styles.eyebrow}>FRESH TECH AT MODERN VIBES</span>
                    <h2 className={styles.heroHeadline}>
                        Designing Homes
                        <br />
                        That{" "}
                        <span className={styles.circledWordWrap}>
                            <span className={styles.circledWordText}>Inspire</span>
                            <HandDrawnOvalSvg />
                        </span>{" "}
                        Living
                    </h2>
                </div>

                <div className={styles.headerRight}>
                    <p className={styles.headerDesc}>
                        From flagship acoustics to connected home appliances, we bring thoughtful,
                        high-performance electronics tailored to your lifestyle and comfort.
                    </p>
                    <Link
                        to={`/products?category=${encodeURIComponent(activeItem.queryCategory)}`}
                        className={styles.ctaPillBtn}
                    >
                        <span className={styles.ctaPillLabel}>Explore {activeItem.shortName}</span>
                        <span className={styles.ctaArrowCircle} aria-hidden="true">
                            <FiArrowRight size={15} />
                        </span>
                    </Link>
                </div>
            </div>

            {/* ── Dynamic 3-Card Bento Showcase Grid ── */}
            <div className={styles.bentoGrid}>
                {/* 1. Large Featured Main Card */}
                <div className={styles.mainCard}>
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={activeItem.id}
                            src={activeItem.image}
                            alt={activeItem.mainTitle}
                            className={styles.mainBgImg}
                            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.35, scale: 1.04 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0.35 }}
                            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                        />
                    </AnimatePresence>

                    <div className={styles.mainCardScrim} aria-hidden="true" />

                    {/* Top-Left Animated Headline & Copy */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={`copy-${activeItem.id}`}
                            className={styles.mainTopCopy}
                            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <h3 className={styles.mainCardTitle}>{activeItem.mainTitle}</h3>
                            <p className={styles.mainCardDesc}>{activeItem.mainDesc}</p>
                        </motion.div>
                    </AnimatePresence>

                    {/* Bottom-Left Floating White 2x3 Stats & Product Bento Card */}
                    <div className={styles.floatingStatsCard}>
                        {/* Row 1 */}
                        <button
                            type="button"
                            onClick={handleCycleNext}
                            className={styles.statsCycleBtn}
                            title="Switch Featured Collection"
                            aria-label="Next featured collection"
                        >
                            <FiPlus size={20} />
                        </button>

                        <div className={styles.statsBeigeTile}>
                            <span className={styles.statsBigNum}>{totalCountLabel}</span>
                            <span className={styles.statsSmallLabel}>Products</span>
                        </div>

                        <div className={styles.statsIconCircle} aria-hidden="true">
                            <ActiveCategoryIcon size={20} />
                        </div>

                        {/* Row 2 */}
                        <div className={styles.miniThumbGrid}>
                            {thumbs.map((src, idx) => (
                                <img
                                    key={idx}
                                    src={src}
                                    alt="Featured product preview"
                                    className={styles.miniThumbImg}
                                    loading="lazy"
                                />
                            ))}
                        </div>

                        <div className={styles.statsBeigeTile}>
                            <span className={styles.statsBigNum}>{activeItem.badgeValue}</span>
                            <span className={styles.statsSmallLabel}>{activeItem.badgeLabel}</span>
                        </div>

                        <div className={styles.statsIconCircle} aria-hidden="true">
                            <FiAward size={20} />
                        </div>
                    </div>

                    {/* Bottom-Right Circular Navigation Arrow */}
                    <Link
                        to={`/products?category=${encodeURIComponent(activeItem.queryCategory)}`}
                        className={styles.mainCornerArrowBtn}
                        aria-label={`Shop ${activeItem.shortName}`}
                        title={`Explore ${activeItem.shortName}`}
                    >
                        <FiArrowRight size={20} />
                    </Link>
                </div>

                {/* 2 & 3. Dynamic Interactive Vertical Collection Cards */}
                {sideIndices.map((colIdx) => {
                    const col = SHOWCASE_COLLECTIONS[colIdx];
                    return (
                        <motion.button
                            key={col.id}
                            type="button"
                            onClick={() => setActiveIndex(colIdx)}
                            className={styles.verticalStripCard}
                            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                            transition={{ duration: 0.25 }}
                            aria-label={`View ${col.shortName}`}
                        >
                            <img
                                src={col.image}
                                alt={col.shortName}
                                className={styles.verticalBgImg}
                                loading="lazy"
                            />
                            <div className={styles.verticalScrim} aria-hidden="true" />

                            <div className={styles.verticalBottomContent}>
                                <div className={styles.verticalTextStack}>
                                    <span className={styles.verticalTextBold}>{col.verticalTop}</span>
                                    <span className={styles.verticalTextLight}>{col.verticalBottom}</span>
                                </div>

                                <span className={styles.verticalArrowCircle} aria-hidden="true">
                                    <FiArrowUpRight size={18} />
                                </span>
                            </div>
                        </motion.button>
                    );
                })}
            </div>
        </section>
    );
};

export default FeaturePromo;
