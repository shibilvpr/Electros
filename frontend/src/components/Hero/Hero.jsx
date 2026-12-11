import { useState, useEffect, useCallback } from "react";
import {
    motion,
    useMotionValue,
    useSpring,
    useReducedMotion,
} from "framer-motion";
import { FiChevronDown, FiSun, FiMoon } from "react-icons/fi";
import styles from "./Hero.module.css";

const DAY_IMAGE = "/images/living-room-day.png.png";
const NIGHT_IMAGE = "/images/living-room-night.png.png";

const SmartHomeBadgeIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M3 10.5L12 3L21 10.5V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V10.5Z"
            fill="#1A140B"
        />
        <path
            d="M9.5 14.5C10.8 13.2 13.2 13.2 14.5 14.5M12 17.5H12.01"
            stroke="#EAD07C"
            strokeWidth="1.9"
            strokeLinecap="round"
        />
    </svg>
);

const GoldenOrbitGlowSvg = () => (
    <svg
        className={styles.orbitGlowSvg}
        viewBox="0 0 760 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <linearGradient id="heroGoldArcLeft" x1="180" y1="35" x2="380" y2="178" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EAD07C" stopOpacity="0" />
                <stop offset="35%" stopColor="#F5DF97" stopOpacity="0.9" />
                <stop offset="80%" stopColor="#DFBA69" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#FFF4D0" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="heroGoldArcRight" x1="580" y1="35" x2="380" y2="178" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EAD07C" stopOpacity="0" />
                <stop offset="35%" stopColor="#F5DF97" stopOpacity="0.9" />
                <stop offset="80%" stopColor="#DFBA69" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#FFF4D0" stopOpacity="1" />
            </linearGradient>
            <radialGradient id="heroGlintFlare" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(380 178) scale(75 18)">
                <stop offset="0%" stopColor="#FFF7DC" stopOpacity="0.95" />
                <stop offset="35%" stopColor="#EAD07C" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#C5A059" stopOpacity="0" />
            </radialGradient>
            <filter id="heroSoftGoldGlow" x="-15%" y="-25%" width="130%" height="150%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>

        {/* Outer soft halo ellipse */}
        <path
            d="M 165 36 C 55 62, 48 135, 225 166 C 300 178, 460 178, 535 166 C 712 135, 705 62, 595 36"
            stroke="#EAD07C"
            strokeOpacity="0.24"
            strokeWidth="5"
            strokeLinecap="round"
            filter="url(#heroSoftGoldGlow)"
        />

        {/* Crisp metallic golden left & right sweeping arcs */}
        <path
            d="M 175 34 C 52 58, 42 138, 232 168 C 288 176, 336 179, 380 178"
            stroke="url(#heroGoldArcLeft)"
            strokeWidth="2"
            strokeLinecap="round"
            filter="url(#heroSoftGoldGlow)"
        />
        <path
            d="M 585 34 C 708 58, 718 138, 528 168 C 472 176, 424 179, 380 178"
            stroke="url(#heroGoldArcRight)"
            strokeWidth="2"
            strokeLinecap="round"
            filter="url(#heroSoftGoldGlow)"
        />

        {/* Bottom center pinpoint star flare */}
        <ellipse cx="380" cy="178" rx="75" ry="18" fill="url(#heroGlintFlare)" />
        <circle cx="380" cy="178" r="3" fill="#FFFDF5" />
    </svg>
);

const Hero = () => {
    const [mode, setMode] = useState("day");
    const shouldReduceMotion = useReducedMotion();

    // Framer Motion values for silky-smooth cursor parallax (0 React re-renders)
    const rawParallaxX = useMotionValue(0);
    const rawParallaxY = useMotionValue(0);
    const parallaxX = useSpring(rawParallaxX, { stiffness: 75, damping: 24, mass: 0.6 });
    const parallaxY = useSpring(rawParallaxY, { stiffness: 75, damping: 24, mass: 0.6 });

    // Preload both high-resolution Day & Night images on mount for instant transition
    useEffect(() => {
        const dayImg = new Image();
        dayImg.src = DAY_IMAGE;

        const nightImg = new Image();
        nightImg.src = NIGHT_IMAGE;
    }, []);

    const handleMouseMove = useCallback(
        (e) => {
            if (shouldReduceMotion) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            rawParallaxX.set(-nx * 24);
            rawParallaxY.set(-ny * 16);
        },
        [rawParallaxX, rawParallaxY, shouldReduceMotion]
    );

    const handleMouseLeave = useCallback(() => {
        rawParallaxX.set(0);
        rawParallaxY.set(0);
    }, [rawParallaxX, rawParallaxY]);

    const scrollToExplore = useCallback(() => {
        window.scrollBy({
            top: window.innerHeight * 0.92,
            behavior: shouldReduceMotion ? "auto" : "smooth",
        });
    }, [shouldReduceMotion]);

    const isNight = mode === "night";

    return (
        <section
            className={styles.heroWrapper}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            aria-label="TECHIO Smart Living Showcase"
        >
            {/* ── Parallax & Cinematic Zoom Background Stage ── */}
            <motion.div
                className={styles.parallaxStage}
                style={shouldReduceMotion ? undefined : { x: parallaxX, y: parallaxY }}
            >
                {/* DAY LIVING ROOM LAYER */}
                <motion.img
                    src={DAY_IMAGE}
                    alt="Sunlit Modern Luxury Living Room with Galaxy OLED Television"
                    className={`${styles.heroBgImg} ${
                        !shouldReduceMotion && !isNight ? styles.ambientZoomActive : ""
                    }`}
                    initial={false}
                    animate={{
                        opacity: isNight ? 0 : 1,
                        scale: shouldReduceMotion ? 1 : isNight ? 1.06 : 1.02,
                    }}
                    transition={{
                        opacity: { duration: shouldReduceMotion ? 0.25 : 1.1, ease: [0.22, 1, 0.36, 1] },
                        scale: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
                    }}
                    decoding="async"
                    fetchPriority="high"
                />

                {/* NIGHT LIVING ROOM LAYER */}
                <motion.img
                    src={NIGHT_IMAGE}
                    alt="Luxurious Nighttime Living Room Retreat with Ambient Smart Lighting"
                    className={`${styles.heroBgImg} ${
                        !shouldReduceMotion && isNight ? styles.ambientZoomActive : ""
                    }`}
                    initial={false}
                    animate={{
                        opacity: isNight ? 1 : 0,
                        scale: shouldReduceMotion ? 1 : isNight ? 1.02 : 1.06,
                    }}
                    transition={{
                        opacity: { duration: shouldReduceMotion ? 0.25 : 1.1, ease: [0.22, 1, 0.36, 1] },
                        scale: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
                    }}
                    decoding="async"
                />
            </motion.div>

            {/* ── Adaptive Day / Night Lighting & Readability Scrims ── */}
            <motion.div
                className={styles.adaptiveLightingScrim}
                initial={false}
                animate={{
                    opacity: isNight ? 1 : 0.78,
                    background: isNight
                        ? "radial-gradient(circle at 50% 42%, rgba(8, 12, 24, 0.32) 0%, rgba(6, 9, 18, 0.62) 72%, rgba(4, 6, 12, 0.88) 100%)"
                        : "radial-gradient(circle at 50% 42%, rgba(10, 12, 18, 0.34) 0%, rgba(10, 12, 18, 0.48) 72%, rgba(6, 8, 13, 0.78) 100%)",
                }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
                aria-hidden="true"
            />
            <div className={styles.bottomFadeOverlay} aria-hidden="true" />

            {/* Subtle warm night ambient aura when Night Mode is active */}
            <motion.div
                className={styles.nightWarmAura}
                initial={false}
                animate={{ opacity: isNight ? 0.45 : 0 }}
                transition={{ duration: 1.0 }}
                aria-hidden="true"
            />

            {/* ── Center Showcase Headline Overlay (Preserved Exact Copy & Layout) ── */}
            <motion.div
                key={`hero-copy-${mode}`}
                className={styles.centerHeroOverlay}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.8, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className={styles.heroPillBadge}>
                    <span className={styles.heroPillIcon}>
                        <SmartHomeBadgeIcon />
                    </span>
                    <span className={styles.heroPillText}>Smart Living. Better Tomorrow</span>
                </div>

                <div className={styles.heroHeadlineWrap}>
                    <GoldenOrbitGlowSvg />
                    <h1 className={styles.heroMainHeadline}>
                        <span className={styles.headlineLine}>Upgrade Your Home</span>
                        <span className={styles.headlineLine}>
                            with <span className={styles.headlineGold}>Smart Technology</span>
                        </span>
                    </h1>
                </div>

                <div className={styles.heroSubRow}>
                    <span className={styles.goldRuleLeft} aria-hidden="true" />
                    <p className={styles.heroSubText}>
                        Premium Home Appliances &amp; Electronics
                        <br />
                        for a Smarter, More Comfortable Life.
                    </p>
                    <span className={styles.goldRuleRight} aria-hidden="true" />
                </div>

                <div className={styles.heroQuoteRow}>
                    <span className={styles.quoteMarkGold} aria-hidden="true">
                        &ldquo;
                    </span>
                    <span className={styles.quoteText}>
                        Smarter Choices. A Better Tomorrow.
                    </span>
                    <span className={styles.quoteMarkGold} aria-hidden="true">
                        &rdquo;
                    </span>
                </div>
            </motion.div>

            {/* ── Left Dynamic Glass Information Card (Preserved Exact Copy & Compact Size) ── */}
            <motion.div
                className={styles.storyCard}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
                <span className={styles.storyTag}>01 / HOME APPLIANCES &amp; ELECTRONICS</span>
                <h2 className={styles.storyTitle}>
                    Designed for Modern <span className={styles.storyTitleGold}>Living</span>
                </h2>
                <p className={styles.storyDesc}>
                    Innovative products, elegant design, and smart solutions for your home.
                </p>
            </motion.div>

            {/* ── Interactive Day / Night Toggle Switch ── */}
            <div
                className={styles.modeToggleContainer}
                role="group"
                aria-label="Living room lighting mode"
            >
                <button
                    type="button"
                    onClick={() => setMode("day")}
                    className={`${styles.modeBtn} ${!isNight ? styles.modeBtnActive : ""}`}
                    aria-pressed={!isNight}
                    title="Switch to Sunlit Day View"
                >
                    {!isNight && (
                        <motion.span
                            layoutId="dayNightActivePill"
                            className={styles.modeActiveIndicatorDay}
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        />
                    )}
                    <span className={styles.modeBtnContent}>
                        <FiSun size={15} />
                        <span>Day</span>
                    </span>
                </button>

                <button
                    type="button"
                    onClick={() => setMode("night")}
                    className={`${styles.modeBtn} ${isNight ? styles.modeBtnActive : ""}`}
                    aria-pressed={isNight}
                    title="Switch to Ambient Night View"
                >
                    {isNight && (
                        <motion.span
                            layoutId="dayNightActivePill"
                            className={styles.modeActiveIndicatorNight}
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        />
                    )}
                    <span className={styles.modeBtnContent}>
                        <FiMoon size={15} />
                        <span>Night</span>
                    </span>
                </button>
            </div>

            {/* ── Bottom Scroll Exploration Hint ── */}
            <button
                type="button"
                className={styles.bottomHintRow}
                onClick={scrollToExplore}
                aria-label="Scroll to explore TECHIO collections"
            >
                <span className={styles.scrollIndicator}>
                    <span>SCROLL TO EXPLORE ARCHITECTURE</span>
                    <FiChevronDown className={styles.bounceArrow} size={18} />
                </span>
            </button>
        </section>
    );
};

export default Hero;
