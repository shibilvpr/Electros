import { Link } from "react-router-dom";
import ParallaxTilt from "../Parallax/ParallaxTilt";
import styles from "./CategoryCard.module.css";

const CategoryCard = ({ title, subtitle, image, categoryName }) => {
    return (
        <ParallaxTilt
            className={styles.cardTiltWrapper}
            maxTilt={8}
            perspective={1000}
            scale={1.03}
            glare={true}
        >
            <Link to={`/products?category=${encodeURIComponent(categoryName)}`} className={styles.card}>
                <img
                    src={image || "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800"}
                    alt={title}
                    className={styles.bgImage}
                />
                <div className={styles.gradientOverlay} />

                <div className={styles.content}>
                    <h3 className={styles.title}>{title}</h3>
                    <p className={styles.subtitle}>{subtitle || `Elegant collection of ${title.toLowerCase()}`}</p>

                    <span className={styles.shopBtn}>
                        Shop Now
                    </span>
                </div>
            </Link>
        </ParallaxTilt>
    );
};

export default CategoryCard;
