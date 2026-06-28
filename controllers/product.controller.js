const Product = require("../models/product");

const addProduct = async (req, res) => {
    try {
        const title = req.body.title;
        const price = req.body.price;
        const quantity = req.body.quantity;
        const company = req.body.companyName;
        const image = req.body.image;

        const product = new Product({
            title,
            price,
            quantity,
            image,
            companyName: company,
        });

        await product.save();
        res.json({
            success: true,
            message: "Added successfully",
            product
        })
    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }
}


const fetchProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json({
            success: true,
            message: "Added successfully",
            products
        })
    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }
}


module.exports = {
    addProduct,
    fetchProducts
}