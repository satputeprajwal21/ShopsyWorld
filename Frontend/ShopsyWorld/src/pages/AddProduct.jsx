import React, { useState } from 'react';
import axios from 'axios';

function AddProduct() {

    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: '',
        description: '',
        stock: '',
        image: ''
    });

    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                'http://localhost:5000/api/products',
                {
                    ...formData,
                    price: Number(formData.price),
                    stock: Number(formData.stock)
                }
            );

            setMessage(response.data.message || 'Product added successfully!');

            setFormData({
                name: '',
                price: '',
                category: '',
                description: '',
                stock: '',
                image: ''
            });

        } catch (error) {
            setMessage(
                error.response?.data?.message || 'Failed to add product'
            );
        }
    };

    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                <div className="col-md-7">

                    <div className="card shadow p-4">

                        <h2 className="text-center text-primary mb-4">
                            Add New Product
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <input
                                type="text"
                                name="name"
                                className="form-control mb-3"
                                placeholder="Product Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                            <br/><br/>

                            <input
                                type="number"
                                name="price"
                                className="form-control mb-3"
                                placeholder="Product Price"
                                min="1"
                                value={formData.price}
                                onChange={handleChange}
                                required
                            />
                           <br/><br/>

                            <input
                                type="text"
                                name="category"
                                className="form-control mb-3"
                                placeholder="Product Category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            />
                           <br/><br/>

                            <textarea
                                name="description"
                                className="form-control mb-3"
                                placeholder="Product Description"
                                value={formData.description}
                                onChange={handleChange}
                            />
                            <br/><br/>

                            <input
                                type="number"
                                name="stock"
                                className="form-control mb-3"
                                placeholder="Available Stock"
                                min="0"
                                value={formData.stock}
                                onChange={handleChange}
                                required
                            />
                            <br/><br/>

                            <input
                                type="url"
                                name="image"
                                className="form-control mb-3"
                                placeholder="Product Image URL"
                                value={formData.image}
                                onChange={handleChange}
                            />
                            <br/><br/>

                            <button className="btn btn-primary w-100">
                                Add Product
                            </button>

                        </form>

                        {message && (
                            <p className="text-center mt-3">
                                {message}
                            </p>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddProduct;