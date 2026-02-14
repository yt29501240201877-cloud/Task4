const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    Name:{
        type:String
    },
    category:{
        type:String
    },
    price:{
        type:Number
    }
},{timestamps:true});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;