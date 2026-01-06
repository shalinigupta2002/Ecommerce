import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import AdminPanel from "./admin/AdminPanel";
import LoginPage from "./components/LoginPage";
import RegistrationPage from "./components/RegistrationPage";
import Dashboard from "./components/Dashboard";
import KycForm from "./components/KycForm";
import ProtectedRoute from "./router/ProtectedRoute";

const API_BASE_URL = "http://localhost:3000/api";

function App() {
  const [userId, setUserId] = useState(localStorage.getItem("userId"));

  const handleLoginSuccess = (token, id) => {
    localStorage.setItem("authToken", token);
    localStorage.setItem("userId", id);
    setUserId(id);
  };

  const handleLogout = () => {
    localStorage.clear();
    setUserId(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="w-full max-w-4xl bg-white p-8 rounded-xl shadow-lg">

        <Routes>

          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route
            path="/login"
            element={
              <LoginPage 
                onLoginSuccess={handleLoginSuccess}
                API_BASE_URL={API_BASE_URL}
              />
            }
          />
          <Route path="/admin" element={<AdminPanel />} />
          <Route
            path="/register"
            element={
              <RegistrationPage API_BASE_URL={API_BASE_URL} />
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard 
                  userId={userId}
                  API_BASE_URL={API_BASE_URL}
                  onLogout={handleLogout}
                />
              </ProtectedRoute>
            }
          />

          <Route
            path="/kyc"
            element={
              <ProtectedRoute>
                <KycForm 
                  userId={userId}
                  API_BASE_URL={API_BASE_URL}
                />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<h2>404 Page Not Found</h2>} />

        </Routes>

      </div>
    </div>
  );
}

export default App;
