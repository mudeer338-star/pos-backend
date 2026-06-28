const Order = require("../models/order");
const Product = require("../models/product");

const createOrder = async (req, res) => {
    try {
        const items = req.body.items;
        const userName = req.body.userName;
        let subTotal = 0;
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            subTotal = subTotal + (item.price * item.quantity);
            const product = await Product.findById(item.productId);
            product.quantity = product.quantity - item.quantity;
            await product.save();
        };

        const totalGst = (10/100) * subTotal;
        const totalPrice = subTotal + totalGst;

        const order = new Order({
            items: items,
            subTotal: subTotal,
            total: totalPrice,
            username: userName
        })

        res.json({
            success: true,
            message: "Order created successfully",
            order
        })
    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }
}


module.exports = {
    createOrder
}