import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ isLoggedIn, handleLogout }) {
    return (
        <nav className="navbar navbar-expand-lg shopsy-navbar sticky-top">
            <div className="container">

                <Link className="navbar-brand fw-bold fs-3" to="/">
                    <span className="brand-dark">Shopsy</span>
                    <span className="brand-orange">World.</span>
                </Link>
{/* 
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                >
                    <span className="navbar-toggler-icon"></span>
                </button> */}

                <div className="collapse navbar-collapse" id="navbarContent">

                    <ul className="navbar-nav mx-auto gap-lg-3">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">Home</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/products">Products</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/categories">Categories</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/cart">Cart</Link>
                        </li>

                        {isLoggedIn && (
                            <li className="nav-item">
                                <Link className="nav-link" to="/add-product">
                                    Add Product
                                </Link>
                            </li>
                        )}
                    </ul>

                    <div className="navbar-actions ms-auto">
                        {isLoggedIn ? (
                            <button className="btn btn-logout" onClick={handleLogout}>
                                Logout
                            </button>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-login">Login</Link>
                                <Link to="/register" className="btn btn-register">Register</Link>
                            </>
                        )}
                    </div>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;