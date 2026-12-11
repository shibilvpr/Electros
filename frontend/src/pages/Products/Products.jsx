import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../../components/ProductCard/ProductCard";
import Loader3D from "../../components/Loader3D/Loader3D";
import { getAllProducts } from "../../services/productService";
import { getAllCategories } from "../../services/categoryService";
import { fallbackProducts } from "../../data/fallbackProducts";
import styles from "./Products.module.css";

const defaultCategories = [
    "All",
    "Mobiles",
    "Laptops",
    "Computers",
    "Televisions",
    "Refrigerators",
    "Washing Machines",
    "Air Conditioners",
    "Kitchen Appliances",
    "Headphones",
    "Smartwatches",
    "Electronic Accessories",
];

const Products = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const initialCategory = searchParams.get("category") || "All";
    const initialKeyword = searchParams.get("keyword") || "";

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState(defaultCategories);
    const [loading, setLoading] = useState(true);

    // Filters state
    const [selectedCategory, setSelectedCategory] = useState(initialCategory);
    const [keyword, setKeyword] = useState(initialKeyword);
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [sort, setSort] = useState("newest");

    // Fetch dynamic categories
    useEffect(() => {
        const loadCategories = async () => {
            try {
                const res = await getAllCategories();
                if (res.success && res.categories && res.categories.length > 0) {
                    setCategories(["All", ...res.categories.map((c) => c.name)]);
                }
            } catch (err) {
                // Keep defaultCategories
            }
        };
        loadCategories();
    }, []);

    useEffect(() => {
        setSelectedCategory(searchParams.get("category") || "All");
        setKeyword(searchParams.get("keyword") || "");
    }, [searchParams]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const params = {};
            if (selectedCategory && selectedCategory !== "All") params.category = selectedCategory;
            if (keyword) params.keyword = keyword;
            if (minPrice) params.minPrice = minPrice;
            if (maxPrice) params.maxPrice = maxPrice;
            if (sort) params.sort = sort;

            const data = await getAllProducts(params);
            if (data.success && data.products && data.products.length > 0) {
                setProducts(data.products);
            } else {
                setProducts(fallbackProducts);
            }
        } catch (error) {
            console.warn("Products API load, using fallback:", error);
            setProducts(fallbackProducts);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [selectedCategory, keyword, sort]);

    const handleCategorySelect = (cat) => {
        setSelectedCategory(cat);
        if (cat === "All") {
            searchParams.delete("category");
        } else {
            searchParams.set("category", cat);
        }
        setSearchParams(searchParams);
    };

    const handleApplyPriceFilter = (e) => {
        e.preventDefault();
        fetchProducts();
    };

    const handleResetFilters = () => {
        setSelectedCategory("All");
        setKeyword("");
        setMinPrice("");
        setMaxPrice("");
        setSort("newest");
        setSearchParams({});
    };

    return (
        <div className={styles.container}>
            <div className={styles.pageHeader}>
                <h1 className={styles.pageTitle}>Product Catalog</h1>
                <p className={styles.pageDesc}>
                    Browse high performance electronics, smart computing devices and premium home appliances.
                </p>
            </div>

            <div className={styles.layout}>
                {/* Filter Sidebar */}
                <aside className={styles.filterSidebar}>
                    {/* Categories */}
                    <div className={styles.filterSection}>
                        <h3 className={styles.filterTitle}>Categories</h3>
                        <ul className={styles.categoryList}>
                            {categories.map((cat) => (
                                <li
                                    key={cat}
                                    className={`${styles.categoryItem} ${selectedCategory === cat ? styles.categoryActive : ""
                                        }`}
                                    onClick={() => handleCategorySelect(cat)}
                                >
                                    {cat}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Price Range Filter */}
                    <div className={styles.filterSection}>
                        <h3 className={styles.filterTitle}>Price Range (₹)</h3>
                        <form onSubmit={handleApplyPriceFilter} className={styles.priceInputs}>
                            <input
                                type="number"
                                placeholder="Min"
                                className={styles.priceInput}
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                            />
                            <span>-</span>
                            <input
                                type="number"
                                placeholder="Max"
                                className={styles.priceInput}
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                            />
                            <button type="submit" className={styles.resetBtn} style={{ padding: "0.5rem" }}>
                                Go
                            </button>
                        </form>
                    </div>

                    {/* Reset button */}
                    <button onClick={handleResetFilters} className={styles.resetBtn}>
                        Reset All Filters
                    </button>
                </aside>

                {/* Product Grid & Top Sort Bar */}
                <main>
                    <div className={styles.topBar}>
                        <span className={styles.resultCount}>
                            Showing <strong>{products.length}</strong> products
                            {selectedCategory !== "All" && ` in ${selectedCategory}`}
                            {keyword && ` for "${keyword}"`}
                        </span>

                        <div className={styles.sortWrapper}>
                            <label htmlFor="sortSelect" className={styles.sortLabel}>
                                Sort By:
                            </label>
                            <select
                                id="sortSelect"
                                className={styles.sortSelect}
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                            >
                                <option value="newest">Newest Arrivals</option>
                                <option value="price_asc">Price: Low to High</option>
                                <option value="price_desc">Price: High to Low</option>
                            </select>
                        </div>
                    </div>

                    {loading ? (
                        <div className={styles.emptyState}>
                            <Loader3D size="md" text="Loading Products in 3D..." />
                        </div>
                    ) : products.length === 0 ? (
                        <div className={styles.emptyState}>
                            <h3 className={styles.emptyTitle}>No products found</h3>
                            <p>Try clearing filters or searching for a different keyword.</p>
                            <button
                                onClick={handleResetFilters}
                                className={styles.resetBtn}
                                style={{ width: "auto", margin: "1rem auto 0", display: "block" }}
                            >
                                Clear Filters
                            </button>
                        </div>
                    ) : (
                        <div className={styles.productGrid}>
                            {products.map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Products;
