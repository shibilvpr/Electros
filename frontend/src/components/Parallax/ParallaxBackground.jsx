import { useEffect, useState } from "react";
import styles from "./ParallaxBackground.module.css";

const ParallaxBackground = () => {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        let ticking = false;

        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    setScrollY(window.pageYOffset || document.documentElement.scrollTop);
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <div className={styles.parallaxRoot} aria-hidden="true">
            {/* Deep Layer 1: Slow floating ambient glow orbs */}
            <div
                className={`${styles.orb} ${styles.orbCyan}`}
                style={{
                    transform: `translate3d(0, ${scrollY * 0.12}px, 0)`,
                }}
            />

            <div
                className={`${styles.orb} ${styles.orbIndigo}`}
                style={{
                    transform: `translate3d(0, ${scrollY * 0.08}px, 0)`,
                }}
            />

            <div
                className={`${styles.orb} ${styles.orbEmerald}`}
                style={{
                    transform: `translate3d(0, ${scrollY * 0.15}px, 0)`,
                }}
            />

            {/* Mid Layer 2: Geometric Floating Tech Particles */}
            <div
                className={`${styles.geoShape} ${styles.geoRing}`}
                style={{
                    transform: `translate3d(0, ${scrollY * -0.18}px, 0) rotate(${scrollY * 0.05}deg)`,
                }}
            />

            <div
                className={`${styles.geoShape} ${styles.geoCross}`}
                style={{
                    transform: `translate3d(0, ${scrollY * 0.22}px, 0) rotate(${scrollY * -0.08}deg)`,
                }}
            />

            <div
                className={`${styles.geoShape} ${styles.geoDotCluster}`}
                style={{
                    transform: `translate3d(0, ${scrollY * -0.1}px, 0)`,
                }}
            />
        </div>
    );
};

export default ParallaxBackground;
