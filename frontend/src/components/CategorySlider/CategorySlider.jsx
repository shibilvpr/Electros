import { useState } from "react";
import CategoryCard from "../CategoryCard/CategoryCard";
import styles from "./CategorySlider.module.css";

const CategorySlider = ({ categories }) => {
    const [isPaused, setIsPaused] = useState(false);

    if (!categories || categories.length === 0) return null;

    // Duplicate items twice for a smooth infinite continuous loop
    const duplicatedCategories = [...categories, ...categories, ...categories];

    return (
        <div
            className={styles.sliderWrapper}
            onMouseDown={() => setIsPaused(true)}
            onMouseUp={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
        >
            <div className={`${styles.track} ${isPaused ? styles.paused : ""}`}>
                {duplicatedCategories.map((cat, index) => (
                    <div key={`${cat._id}-${index}`} className={styles.cardItem}>
                        <CategoryCard
                            title={cat.name}
                            subtitle={cat.subtitle || cat.description}
                            image={cat.image}
                            categoryName={cat.name}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CategorySlider;
