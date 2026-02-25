import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from "axios";
import { USER_API_END_POINT } from '../utils/constant';
import toast from "react-hot-toast";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const getInputData = async (e) => {
    e.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      toast.error("Email and Password are required");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        `${USER_API_END_POINT}/login`,
        {
          email: trimmedEmail,
          password,
        },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true, // REQUIRED for cookie auth
        }
      );

      if (res?.data?.success) {
        toast.success(res.data.message || "Login successful");

        // Clear sensitive field only
        setPassword("");

        // Direct navigation (cookie already set by backend)
        navigate("/", { replace: true });
      }

    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Login failed";

      toast.error(message);
      console.error("Login Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      
      {/* LEFT SIDE - Branding */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-700 via-cyan-600 to-teal-500 items-center justify-center text-white px-16">
        <div className="max-w-xl">
          <h1 className="text-5xl font-bold leading-tight">
            Hospital Management System 🏥
          </h1>
          <p className="text-lg text-blue-100 mt-4 leading-relaxed">
            Securely manage patients, doctors, beds, and appointments
            with an intelligent hospital dashboard.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center bg-gray-50 px-6 lg:px-12">
        
        <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-2xl border border-gray-200">
          
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-800">
              Welcome Back 👋
            </h2>
            <p className="text-gray-500 mt-2">
              Login to access your hospital dashboard
            </p>
          </div>

          <form onSubmit={getInputData} className="space-y-6">
            
            {/* Email */}
            <div>
              <label className="text-sm font-semibold text-gray-700">
                Email Address
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="doctor@hospital.com"
                className="w-full mt-2 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-semibold text-gray-700">
                Password
              </label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="Enter your password"
                className="w-full mt-2 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg transition duration-300 hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "Login to Dashboard"}
            </button>

            {/* Register Link */}
            <p className="text-gray-500 text-sm text-center">
              Don’t have an account?{" "}
              <Link
                to="/register"
                className="text-blue-600 font-semibold hover:underline"
              >
                Create Account
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;