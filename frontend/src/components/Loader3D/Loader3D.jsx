import styles from "./Loader3D.module.css";

/**
 * Loader3D - A lightweight, high-performance in-page loader component.
 * Pure CSS animated dual-ring loader without WebGL / Three.js overhead.
 */
const Loader3D = ({ size = "md", text = "Loading..." }) => {
    return (
        <div className={styles.loaderContainer}>
            <div className={`${styles.spinnerWrapper} ${styles[size] || styles.md}`}>
                <div className={styles.spinnerOuter} />
                <div className={styles.spinnerInner} />
            </div>

            <div className={styles.textWrapper}>
                <span className={styles.loaderPulse} />
                <span className={styles.loaderText}>{text}</span>
            </div>
        </div>
    );
};

export default Loader3D;
