import Category from "../models/Category.js";

// Helper to generate slug
const createSlug = (name) => {
    return name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9 -]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
};

// Get All Categories (Public)
export const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find().sort({ createdAt: 1 });
        res.status(200).json({
            success: true,
            categories,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch categories",
            error: error.message,
        });
    }
};

// Create Category (Admin)
export const createCategory = async (req, res) => {
    try {
        const { name, description, subtitle, image } = req.body;

        if (!name || !image) {
            return res.status(400).json({
                success: false,
                message: "Category name and image are required",
            });
        }

        const slug = createSlug(name);
        const existing = await Category.findOne({ name });
        if (existing) {
            return res.status(400).json({
                success: false,
                message: "Category with this name already exists",
            });
        }

        const category = await Category.create({
            name,
            slug,
            description: description || "",
            subtitle: subtitle || `Collection of ${name}`,
            image,
        });

        res.status(201).json({
            success: true,
            message: "Category created successfully",
            category,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create category",
            error: error.message,
        });
    }
};

// Update Category (Admin)
export const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, subtitle, image } = req.body;

        const category = await Category.findById(id);
        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found",
            });
        }

        if (name) {
            category.name = name;
            category.slug = createSlug(name);
        }
        if (description !== undefined) category.description = description;
        if (subtitle !== undefined) category.subtitle = subtitle;
        if (image) category.image = image;

        await category.save();

        res.status(200).json({
            success: true,
            message: "Category updated successfully",
            category,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update category",
            error: error.message,
        });
    }
};

// Delete Category (Admin)
export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await Category.findById(id);
        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found",
            });
        }

        await Category.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "Category deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete category",
            error: error.message,
        });
    }
};
