const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Product name is Required"],
        trim: true
    },
    price: {
        type: Number,
        min: 1,
        required: [true, "Product price is cannot be Empty"]
    },
    category: {
        type: String,
        required: [true, "please select the category of product"]
    },
    description: {
        type: String,
    },
    image: {
        type: String,
        default: ''
    },
    stock: {
        type: Number,
        min: [0, "Stock cannot be negative"]
    }
});


const Product = mongoose.model('Product', productSchema);

module.exports = Product;