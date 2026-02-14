require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

async function dbconnest() {
    try {
        await  mongoose.connect(process.env.URL)
        console.log("Connected Successfully");
    } catch (error) {
        console.log(error);
    }
}

dbconnest();

const Product = require("./model/Product");

app.post("/products", async (req, res) => {
    try {
        const {Name,category,price} = req.body;
        const product = await Product.create({Name,category,price});
        res.status(201).json({msg:"Product created successfully", product});
    } catch (error) {
        console.log(error);
    }
});

app.get("/products", async (req, res) => {
    try {
        const product = await Product.find(req.query);
        res.status(200).json({msg:"Products retrieved successfully", product});
    } catch (error) {
        console.log(error);
    }
});

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})