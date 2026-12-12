require('dotenv').config();

const bcrypt = require("bcryptjs");

const verifyToken = require('./middleware/verifyToken');

const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/Product')
const User = require('./models/User')
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();

app.use(cors({
    origin: ['http://localhost:5173',
        'https://shopsy-world-e.vercel.app',
        'https://shopsy-world-bpq6egvxm-prajwal-4011.vercel.app'
    ]
}));

app.use(express.json());

const port = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected Succesfully");
    })
    .catch((error) => {
        console.log("MongoDB connection failed", error);
    });


app.get("/", (req, res) => {
    res.send("Welcome to ShopsyWorld!");
});


//fetch product details
app.get("/api/products", async(req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json({
            message: "products fetched succesfully",
            product: products
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

//Add the product
app.post("/api/products", async(req, res) => {
    try {
        const newProduct = new Product({
            name: req.body.name,
            price: req.body.price,
            category: req.body.category,
            description: req.body.description,
            stock: req.body.stock,
            image: req.body.image,
        });
        const savedProduct = await newProduct.save();
        res.status(201).json({ savedProduct });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

//update product details
app.put("/api/products/:id", async(req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid Product Id"
            })
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
        );

        if (!updatedProduct) {
            return res.status(400).json({
                message: "Product not found"
            });
        } else {
            res.status(200).json({
                message: "Product updated Succesfully",
                product: updatedProduct
            });
        }
    } catch (error) {
        res.status(400).json({
            message: err.message
        });
    }
});


//delete the product
app.delete("/api/products/:id", async(req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid Product Id"
            })
        }


        const deletedProduct = await Product.findByIdAndDelete(req.params.id);

        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }
        res.status(200).json({
            message: "Product deleted Successfully",
            product: deletedProduct
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }

});



app.get("/api/products/:id", async(req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }
        res.status(200).json({
            message: "Product fetched successfully",
            product: product
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


//User-Registration rOUTE
app.post("/api/register", async(req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are Mandatory"
            });
        }

        //checking user exists or not
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                message: "User already Exist"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10); //convert password to hash value

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: "User registered successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


//User-Login -Route
app.post('/api/login', async(req, res) => {
    try {
        const { email, password } = req.body;
        //highlight-important one
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and Password Required"
            });
        }

        const user = await User.findOne({ email });
        //check user exist or not
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        //match the existing information
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        const token = jwt.sign({ userId: user._id },
            process.env.JWT_SECRET, { expiresIn: "1h" }
        );

        res.status(200).json({
            message: "Login successful",
            token: token
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


app.listen(port, () => {
    console.log("listening to port 5000");
});