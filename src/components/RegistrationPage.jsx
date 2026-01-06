// src/components/RegistrationPage.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { Link } from "react-router-dom"

// const RegistrationPage = ({ onRegisterSuccess, API_BASE_URL }) 
const RegistrationPage = ({
  onRegisterSuccess = () => {},
  API_BASE_URL
}) =>{
  const [formData, setFormData] = useState({
    businessName: '', businessEmail: '', mobileNumber: '',
    password: '', confirmPassword: '', industryType: '', agreeToTerms: false
  });
  const [showOtp, setShowOtp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const validateForm = () => {
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return false;
    }
    if (!formData.businessName || !formData.businessEmail || !formData.password || !formData.agreeToTerms) {
      setError("Please fill all required fields and agree to terms.");
      return false;
    }
    // Add more complex regex for email/mobile validation here
    return true;
  };

  const handleCreateAccount = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setError('');

    try {
      const response = await axios.post(`${API_BASE_URL}/register`, formData);
      alert(response.data.message);
      onRegisterSuccess();
    } catch (err) {
      console.error("Registration failed:", err);
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Left Side: Branding */}
      <div className="hidden md:flex flex-col justify-center items-center bg-indigo-600 rounded-lg p-6">
        <h2 className="text-3xl font-bold text-white mb-4">Welcome to Bold & Wise Ventures</h2>
        <p className="text-indigo-200 text-sm mt-4">Begin, be bold, and venture to be wise.</p>
      </div>

      {/* Right Side: Form */}
      <div className="p-4">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Create Business Account</h2>
        <div className="space-y-4">
          
          {error && <p className="text-sm text-red-600 font-medium p-2 bg-red-100 rounded">{error}</p>}

          {/* Form Fields... (same as before, but linked to formData) */}
          <input type="text" name="businessName" placeholder="Business Name" value={formData.businessName} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" />
          <input type="email" name="businessEmail" placeholder="Business Email" value={formData.businessEmail} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" />
          
          <div className="flex space-x-2">
            <input type="text" name="mobileNumber" placeholder="Mobile Number" value={formData.mobileNumber} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" />
            <button type="button" onClick={() => setShowOtp(true)} className="px-4 py-3 bg-gray-200 text-gray-800 rounded-lg">Get OTP</button>
          </div>
          
          {showOtp && <input type="text" name="otp" placeholder="Enter OTP" className="w-full p-3 border border-green-500 rounded-lg" />}

          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" />
          <input type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" />
          
          <select name="industryType" value={formData.industryType} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg bg-white">
            <option value="">Select Industry Type</option>
            <option value="IT">Perfumes</option>
          </select>

          <div className="flex items-center">
            <input type="checkbox" name="agreeToTerms" id="agreeToTerms" checked={formData.agreeToTerms} onChange={(e) => setFormData({...formData, agreeToTerms: e.target.checked})} className="h-4 w-4 text-indigo-600 border-gray-300 rounded" />
            <label htmlFor="agreeToTerms" className="ml-2 text-sm text-gray-600">I agree to the Terms</label>
          </div>

          <button onClick={handleCreateAccount} disabled={loading} className="w-full p-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-200 disabled:bg-indigo-400">
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
          <p className="text-sm text-center text-gray-600 mt-4">
  Already have an account?{" "}
  <Link
    to="/login"
    className="text-indigo-600 hover:underline"
  >
    Log in
  </Link>
</p>
          
        </div>
      </div>
    </div>
  );
};

export default RegistrationPage;