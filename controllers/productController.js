import { ProductsModel } from "../models/product.js";

export const getProduct = async (req, res) => {
    try{
        const products = await ProductsModel.find();
        return res.status(200).json({
            success: true,
            message: "Products fetched successfully.",
            data: products
        })
    } catch(err) {
        console.log(err, "Error fetching products.");
        return res.status(500).json({
            success: false,
            message: "Error fetching products."
        });
    }
};

export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const singleProduct = await ProductsModel.findById(id);
        return res.status(200).json({
            success : true,
            message : "Successful.",
            data : singleProduct
        });
    } catch(err) {
        console.log("Error fetching product", err);
        return res.status(404).json({
            success : true,
            message : "Error fetching product."
        })
    }
};

export const createProduct = async (req, res) => {
    try {
        const newProduct = new ProductsModel(req.body);

        await newProduct.save();
        return res.status(201).json({
            success: true,
            message: "Product created successfully.",
            data: newProduct
        })
    } catch(err) {
        console.log(err, "Error creating product.");
        return res.status(500).json({
            success: false,
            message: "Error creating product." 
        });
    }
};

export const updatedProduct = async (req, res) => {
    console.log("Updating product...");
    try {
        const { id } = req.params;
        console.log("Product ID:", id);
        console.log("Update data:", req.body);

        const updatedProduct = await ProductsModel.findByIdAndUpdate(
            id,
            req.body,
            {new: true}
        );
        if(!updatedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found."
            });
        }
        return res.status(200).json({
            success: true,
            message: "Product updated successfully.",
            data: updatedProduct
        });
    } catch(error) {
        console.log("Error updating product: ->", error);
        return res.status(500).json({
            success: false,
            message: "Oops! something went wrong, please try again."
        });
    }
};

export const deleteProduct = async (req, res) => {
    
    try {
        const { id } = req.params;

        const deletedProduct =await ProductsModel.findByIdAndDelete(id);
        if(!deletedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found."
            });
        }
        return res.status(200).json({
            success: true,
            message: "Product deleted successfully.",
            data: deletedProduct
        });
    } catch(error) {
        console.log("Error deleting product: ->", error);
        return res.status(500).json({
            success: false,
            message: "Oops! something went wrong, please try again."
        });
    }
};

export const getProductOverview = async (req, res) => {
    try {
        const totalProducts = await ProductsModel.countDocuments();

        const inStockProducts = await ProductsModel.countDocuments({
            quantity: { $gt: 0 }
        });

        const lowStockProducts = await ProductsModel.countDocuments({
            quantity: { $gt: 0, $lte: 5 }
        });

        const stockLevel = totalProducts > 0
            ? Math.round((inStockProducts / totalProducts) * 100)
            : 0;

        return res.status(200).json({
            success: true,
            message: "Inventory overview fetched successfully.",
            data: {
                totalProducts,
                inStockProducts,
                lowStockProducts,
                stockLevel
            }
        });

    } catch (error) {
        console.log("Error fetching inventory overview:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch inventory overview."
        });
    }
};