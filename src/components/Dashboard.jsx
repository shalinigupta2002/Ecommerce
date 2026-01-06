// src/components/Dashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Dashboard = ({ userId, API_BASE_URL, onLogout }) => {
  const navigate = useNavigate();
  const [kycData, setKycData] = useState(null);

  // Fetch KYC status on load
  useEffect(() => {
    const fetchKyc = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/kyc/status/${userId}`);
        setKycData(response.data);
      } catch (err) {
        console.error("Error fetching KYC:", err);
      }
    };

    fetchKyc();
  }, [userId]);

  // Start KYC → navigate with state
  const handleStartKyc = () => {
    navigate("/kyc", { state: { kycData } });
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Welcome to Dashboard</h1>

      <p className="mb-3 text-gray-700">
        KYC Status:{" "}
        <span className="font-semibold text-indigo-600">
          {kycData?.kyc_status || "Not Started"}
        </span>
      </p>

      <button
        onClick={handleStartKyc}
        className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
      >
        Start KYC
      </button>

      <button
        onClick={onLogout}
        className="ml-4 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
