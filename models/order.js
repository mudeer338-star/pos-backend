const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    items: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Products',
            },
            price: {
                type: Number
            },
            quantity: {
                type: Number
            }
        }
    ],
    subTotal: {
        type: Number,
        required: true
    },
    total: {
        type: Number,
        required: true
    },
    username: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("Orders", orderSchema); 