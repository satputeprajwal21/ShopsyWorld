import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

function Home({ addToCart }) {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get(
                    'https://shopsyworld.onrender.com/api/products'
                );

                setProducts(response.data.product);
            } catch (error) {
                setError('Unable to load products');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const handleDeleteProduct = async (id) => {
    const confirmDelete = window.confirm(
        'Are you sure you want to delete this product?'
    );

    if (!confirmDelete) return;

    try {
        const token = localStorage.getItem('token');

        await axios.delete(
            `https://shopsyworld.onrender.com${id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setProducts(prevProducts =>
            prevProducts.filter(product => product._id !== id)
        );

        alert('Product deleted successfully!');

    } catch (error) {
        alert(error.response?.data?.message || 'Unable to delete product');
    }
};

    return (
        <>
            <div className="container-fluid bg-light py-5">
                <div className="container">
                    <div className="row align-items-center">

                        <div className="col-md-6">
                            <h1 className="display-4 fw-bold">
                                Welcome to <span className="text-primary">
                                    ShopsyWorld
                                </span>
                            </h1>

                            <h3 className="text-secondary mt-3">
                                Discover Amazing Products at Amazing Prices!
                            </h3>

                            <p className="lead mt-3">
                                Explore fashion, electronics, accessories and more.
                            </p>
                        </div>

                        <div className="col-md-6 text-center mt-4 ecommerce">
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4Tv_RmbewymPZ0YpkbZ19IZRr01uMXUGl_mw6s2dsLw&s=10text=ShopsyWorld+Shopping"
                                alt="Shopping"
                            />
                        </div>

                    </div>
                </div>
            </div>

            <div className="container my-5">

                <h2 className="text-center fw-bold mb-4">
                    Featured Products
                </h2>

                {loading && <p className="text-center">Loading products...</p>}

                {error && <p className="text-danger text-center">{error}</p>}

                {!loading && !error && products.length === 0 && (
                    <p className="text-center">No products available.</p>
                )}

                <div className="row g-4 product-grid">

                    {products.map((product) => (
                        <div className="col-12 col-sm-6 col-lg-4" key={product._id}>
                            <ProductCard
                                product={product}
                                onAddToCart={addToCart}
                                onDeleteProduct={handleDeleteProduct}
                            />
                        </div>
                    ))}

                </div>
            </div>
        </>
    );
}

export default Home;