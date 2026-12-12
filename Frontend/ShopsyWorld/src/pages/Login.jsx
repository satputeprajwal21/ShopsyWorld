import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function Login({ setIsLoggedIn}) {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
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
                'https://shopsyworld.onrender.com/api/login',
                formData
            );

            localStorage.setItem('token', response.data.token);
            setIsLoggedIn(true);

            setMessage('Login successful!');

            setTimeout(() => navigate('/'), 1000);

        } catch (error) {
            setMessage(
                error.response?.data?.message || 'Login failed'
            );
        }
    };

    return (
        <div className="container ">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow p-4 ">

                        <h2 className="text-center text-primary mb-4">
                            Login
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <input
                                type="email"
                                name="email"
                                className="form-control mb-3"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            <br/>
                            <br/>

                            <input
                                type="password"
                                name="password"
                                className="form-control mb-3"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            <br/>
                            <br/>

                            <button className="btn btn-primary ">
                                Login
                            </button>

                        </form>

                        <p className="text-center mt-3">
                            Don't have an account?
                            <Link to="/register"> Register</Link>
                        </p>

                        {message && (
                            <p className="text-center mt-2">
                                {message}
                            </p>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;