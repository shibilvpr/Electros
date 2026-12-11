import { useEffect, useState } from "react";
import {
    motion,
    AnimatePresence,
    useMotionValue,
    useTransform,
    animate,
} from "framer-motion";
import styles from "./Preloader.module.css";

const BRAND_LETTERS = [
    { char: "T", isGold: false },
    { char: "E", isGold: false },
    { char: "C", isGold: false },
    { char: "H", isGold: false },
    { char: "I", isGold: true },
    { char: "O", isGold: true },
];

const Preloader = ({ onFinish }) => {
    const [isVisible, setIsVisible] = useState(true);
    const progress = useMotionValue(0);
    const roundedPercent = useTransform(progress, (latest) => Math.round(latest));
    const barScaleX = useTransform(progress, [0, 100], [0, 1]);

    // Lock background scrolling while the preloader is active
    useEffect(() => {
        if (!isVisible) {
            const forceCleanup = setTimeout(() => {
                onFinish?.();
            }, 850);
            return () => clearTimeout(forceCleanup);
        }

        const prevBodyOverflow = document.body.style.overflow;
        const prevHtmlOverflow = document.documentElement.style.overflow;

        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = prevBodyOverflow;
            document.documentElement.style.overflow = prevHtmlOverflow;
        };
    }, [isVisible, onFinish]);

    // Synchronized Framer Motion loading progress (0% -> 100%)
    useEffect(() => {
        let holdTimer;
        let isCompleted = false;
        progress.set(0);

        const triggerExit = () => {
            if (isCompleted) return;
            isCompleted = true;
            holdTimer = setTimeout(() => {
                setIsVisible(false);
            }, 260);
        };

        const controls = animate(progress, 100, {
            duration: 2.2,
            ease: [0.22, 1, 0.36, 1],
            onComplete: triggerExit,
        });

        // Safety fallback in case browser throttles rAF
        const safetyTimer = setTimeout(triggerExit, 3200);

        return () => {
            controls.stop();
            if (holdTimer) clearTimeout(holdTimer);
            clearTimeout(safetyTimer);
        };
    }, [progress]);

    return (
        <AnimatePresence onExitComplete={onFinish}>
            {isVisible && (
                <motion.div
                    key="techio-preloader"
                    className={styles.preloaderOverlay}
                    style={{ pointerEvents: isVisible ? "auto" : "none" }}
                    initial={{ opacity: 1, y: "0%" }}
                    animate={{ opacity: 1, y: "0%" }}
                    exit={{
                        opacity: 0,
                        y: "-3%",
                        transition: {
                            duration: 0.65,
                            ease: [0.76, 0, 0.24, 1],
                        },
                    }}
                    role="status"
                    aria-live="polite"
                    aria-label="Loading TECHIO"
                >
                    {/* Subtle warm ambient radial glow */}
                    <div className={styles.ambientGlow} aria-hidden="true" />

                    {/* Centered TECHIO Brand Wordmark */}
                    <motion.div
                        className={styles.centerStage}
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            transition: {
                                duration: 0.85,
                                ease: [0.16, 1, 0.3, 1],
                            },
                        }}
                    >
                        <motion.div
                            className={styles.wordmarkRow}
                            initial={{ letterSpacing: "0.24em" }}
                            animate={{
                                letterSpacing: "0.1em",
                                transition: {
                                    duration: 1.4,
                                    delay: 0.15,
                                    ease: [0.16, 1, 0.3, 1],
                                },
                            }}
                            aria-label="TECHIO"
                        >
                            {BRAND_LETTERS.map((item, idx) => (
                                <span key={idx} className={styles.letterMask}>
                                    <motion.span
                                        className={`${styles.letterChar} ${
                                            item.isGold ? styles.goldLetter : styles.darkLetter
                                        }`}
                                        initial={{ y: "110%", opacity: 0 }}
                                        animate={{
                                            y: "0%",
                                            opacity: 1,
                                            transition: {
                                                duration: 0.72,
                                                delay: 0.08 + idx * 0.065,
                                                ease: [0.16, 1, 0.3, 1],
                                            },
                                        }}
                                    >
                                        {item.char}
                                    </motion.span>
                                </span>
                            ))}
                        </motion.div>

                        <motion.p
                            className={styles.brandTagline}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                transition: {
                                    duration: 0.7,
                                    delay: 0.55,
                                    ease: [0.16, 1, 0.3, 1],
                                },
                            }}
                        >
                            SMART LIVING &bull; ELEVATED ELECTRONICS
                        </motion.p>
                    </motion.div>

                    {/* Bottom-Right Synchronized Percentage Counter */}
                    <motion.div
                        className={styles.counterContainer}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            transition: {
                                duration: 0.5,
                                delay: 0.15,
                                ease: [0.16, 1, 0.3, 1],
                            },
                        }}
                    >
                        <motion.span className={styles.counterNumber}>
                            {roundedPercent}
                        </motion.span>
                        <span className={styles.counterPercentSign}>%</span>
                    </motion.div>

                    {/* Bottom Full-Width Thin Gold Progress Bar */}
                    <div className={styles.progressTrack} aria-hidden="true">
                        <motion.div
                            className={styles.progressFill}
                            style={{ scaleX: barScaleX }}
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Preloader;
