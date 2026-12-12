import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function Register() {

    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const [message, setMessage] = useState('');
    const handleChange = (err) => {
        setFormData({
            ...formData,
            [err.target.name]: err.target.value
        });
    };

    const handleSubmit = async (err) => {
        err.preventDefault();

        try {
            const response = await axios.post(
                'https://shopsyworld.onrender.com/api/register',
                formData
            );
            setMessage(response.data.message);
            setTimeout(() => navigate('/login'), 1000);
        } catch (error) {
            setMessage(
                error.response?.data?.message || 'Registration failed'
            );
        }
    };

    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow p-4">
                        <h2 className="text-center text-primary mb-4">
                            Create Account
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <input
                                type="text"
                                name="name"
                                className="form-control mb-3"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                required/>
                                <br/>
                                <br/>

                            <input
                                type="email"
                                name="email"
                                className="form-control mb-3"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={handleChange}
                                required/>
                                <br/>
                                <br/>
                                

                            <input
                                type="password"
                                name="password"
                                className="form-control mb-3"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                required/>
                                <br/>
                                <br/>


                            <button className="btn btn-primary">
                                Register
                            </button>

                        </form>

                        <p className="text-center mt-3">
                            Already have an account?
                            <Link to="/login"> Login</Link>
                        </p>

                        {message && (
                            <p className="text-center mt-2">{message}</p>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;