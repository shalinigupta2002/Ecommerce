// src/components/LoginPage.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from "react-router-dom";

const LoginPage = ({ onLoginSuccess, API_BASE_URL }) => {

    const navigate = useNavigate();   // ✅ Correct placement

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async () => {
        if (!email || !password) {
            setError("Email and password are required.");
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await axios.post(`${API_BASE_URL}/login`, { email, password });

            // Save token & userId
            onLoginSuccess(response.data.token, response.data.userId);

            // ⭐ Redirect to dashboard
            navigate("/dashboard");

        } catch (err) {
            console.error("Login failed:", err);
            setError(err.response?.data?.message || "Login failed. Check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto p-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
                Login to Dashboard
            </h2>

            <div className="space-y-4">

                {error && (
                    <p className="text-sm text-red-600 font-medium p-2 bg-red-100 rounded">
                        {error}
                    </p>
                )}

                <input
                    type="text"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        setError('');
                    }}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                        setError('');
                    }}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500"
                />

                <button
                    onClick={handleLogin}
                    disabled={loading}
                    className="w-full p-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition disabled:bg-indigo-400"
                >
                    {loading ? 'Logging In...' : 'Login'}
                </button>

                <div className="flex justify-between text-sm mt-4">
                    <Link to="/reset" className="text-indigo-600 hover:underline">
                        Forgot password?
                    </Link>

                    <Link to="/register" className="text-gray-600 hover:underline">
                        Create account
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default LoginPage;
