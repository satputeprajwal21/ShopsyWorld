import { useState, useEffect } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

import Navbar from './components/Navbar';
import Categories from './components/Categories';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Register from './pages/Register';
import Login from './pages/Login';
import AddProduct from './pages/AddProduct';

function Footer() {
    return (
        <footer className="shopsy-footer">
            <div className="container">
                <div className="row gy-4">

                    <div className="col-md-5">
                        <h3>
                            <span className="footer-brand-dark">Shopsy</span>
                            <span className="footer-brand-orange">World.</span>
                        </h3>
                        <p>
                            Discover amazing products at amazing prices.
                            Your shopping destination for fashion,
                            electronics, accessories and more.
                        </p>
                    </div>

                    {/* <div className="col-md-3">
                        <h5>Quick Links</h5>
                        <a href="/">Home</a>
                        <a href="/products">Products</a>
                        <a href="/cart">Cart</a>
                        <a href="/register">Register</a>
                    </div> */}

                    <div className="col-md-4">
                        <h5>About ShopsyWorld</h5>
                        <p>
                            We aim to make online shopping simple,
                            convenient and enjoyable.
                        </p>
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>
                        © {new Date().getFullYear()} ShopsyWorld.
                        All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

function App() {
    const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
        }, [cart]);

    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem('token')
    );

    const addToCart = (product) => {
    setCart(prevCart => {
        const productId = product._id || product.id;

        const existing = prevCart.find(
            item => (item._id || item.id) === productId
        );

        if (existing) {
            return prevCart.map(item =>
                (item._id || item.id) === productId
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );
        }

        return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsLoggedIn(false);
    };

    return (
        <BrowserRouter>
            <div className="app-layout">

                <Navbar
                    isLoggedIn={isLoggedIn}
                    handleLogout={handleLogout}
                />

                <main className="app-main">
                    <Routes>

                        <Route path="/register" element={<Register />} />

                        <Route path="/login" element={
                            <Login setIsLoggedIn={setIsLoggedIn} />
                        } />

                        <Route path="/" element={
                            <>
                                <Home addToCart={addToCart} />
                                <Categories />
                            </>
                        } />

                        <Route path="/cart" element={
                            <ProtectedRoute>
                                <Cart cart={cart} setCart={setCart} />
                            </ProtectedRoute>
                        } />

                        <Route path="/products" element={
                            <Home addToCart={addToCart} />
                        } />

                        <Route path="/add-product" element={
                            <ProtectedRoute>
                                <AddProduct />
                            </ProtectedRoute>
                        } />

                    </Routes>
                </main>

                <Footer />

            </div>
        </BrowserRouter>
    );
}

export default App;