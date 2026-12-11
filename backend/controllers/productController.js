import Product from "../models/Product.js";
import Order from "../models/Order.js";
import User from "../models/User.js";

// Add Product (Admin)
export const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      offerPrice,
      category,
      brand,
      stock,
      featured,
      images,
      attributes,
      categoryDetails,
    } = req.body;

    if (!name || !description || !price || !category || !brand) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields",
      });
    }

    // Normalize images array
    let formattedImages = [];
    if (Array.isArray(images) && images.length > 0) {
      formattedImages = images.map((img) => {
        if (typeof img === "string") {
          return { url: img, public_id: "img_" + Date.now() };
        }
        return {
          url: img.url || "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800",
          public_id: img.public_id || "img_" + Date.now(),
        };
      });
    } else {
      formattedImages = [
        {
          url: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800",
          public_id: "default_product",
        },
      ];
    }

    const normalizedAttributes =
      attributes && typeof attributes === "object" && !Array.isArray(attributes)
        ? attributes
        : categoryDetails && typeof categoryDetails === "object" && !Array.isArray(categoryDetails)
        ? categoryDetails
        : {};

    const product = await Product.create({
      name,
      description,
      price: Number(price),
      offerPrice: Number(offerPrice) || 0,
      category,
      brand,
      stock: Number(stock) || 0,
      featured: Boolean(featured),
      images: formattedImages,
      attributes: normalizedAttributes,
      categoryDetails: normalizedAttributes,
    });

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    console.error("Add product error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to add product",
      error: error.message,
    });
  }
};

// Get All Products (With Search, Filter, Sort)
export const getAllProducts = async (req, res) => {
  try {
    const { keyword, category, brand, minPrice, maxPrice, sort, featured } = req.query;

    let filter = {};

    // Search query by name, brand, category
    if (keyword) {
      filter.$or = [
        { name: { $regex: keyword, $options: "i" } },
        { brand: { $regex: keyword, $options: "i" } },
        { category: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
      ];
    }

    // Category filter
    if (category && category !== "All") {
      filter.category = category;
    }

    // Brand filter
    if (brand && brand !== "All") {
      filter.brand = brand;
    }

    // Featured filter
    if (featured === "true") {
      filter.featured = true;
    }

    // Price filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // Sorting options
    let sortOptions = { createdAt: -1 }; // default newest
    if (sort === "price_asc") {
      sortOptions = { price: 1 };
    } else if (sort === "price_desc") {
      sortOptions = { price: -1 };
    } else if (sort === "newest") {
      sortOptions = { createdAt: -1 };
    }

    const products = await Product.find(filter).sort(sortOptions);

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("Get products error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to get products",
      error: error.message,
    });
  }
};

// Get Single Product
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch product details",
      error: error.message,
    });
  }
};

// Update Product (Admin)
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const updatePayload = { ...req.body };
    if (
      updatePayload.attributes &&
      typeof updatePayload.attributes === "object" &&
      !Array.isArray(updatePayload.attributes)
    ) {
      updatePayload.categoryDetails = updatePayload.attributes;
    } else if (
      updatePayload.categoryDetails &&
      typeof updatePayload.categoryDetails === "object" &&
      !Array.isArray(updatePayload.categoryDetails)
    ) {
      updatePayload.attributes = updatePayload.categoryDetails;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updatePayload,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update product",
      error: error.message,
    });
  }
};

// Delete Product (Admin)
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete product",
      error: error.message,
    });
  }
};

// Get Admin Dashboard Stats
export const getAdminStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalUsers = await User.countDocuments();

    // Calculate revenue
    const orders = await Order.find({ orderStatus: { $ne: "Cancelled" } });
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);

    // Low stock products (< 5)
    const lowStockProducts = await Product.find({ stock: { $lte: 5 } }).select("name stock category price");

    // Recent orders
    const recentOrders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      stats: {
        totalProducts,
        totalOrders,
        totalUsers,
        totalRevenue,
      },
      lowStockProducts,
      recentOrders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch admin stats",
      error: error.message,
    });
  }
};