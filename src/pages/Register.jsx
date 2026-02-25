import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from "axios"
import { USER_API_END_POINT } from '../utils/constant';
import toast from "react-hot-toast";

const Register = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("DOCTOR"); // must match backend enum
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const getInputData = async (e) => {
    e.preventDefault();

    // Trim inputs (prevents hidden auth bugs)
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !password) {
      toast.error("All fields are required");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        `${USER_API_END_POINT}/register`,
        {
          name: trimmedName,
          email: trimmedEmail,
          password,
          role,
        },
        {
          headers: { 'Content-Type': 'application/json' },
          withCredentials: true
        }
      );

      if (res?.data?.success) {
        toast.success(res.data.message || "Registration successful");

        // Reset only after success (better UX)
        setName("");
        setEmail("");
        setPassword("");
        setRole("DOCTOR");

        navigate("/login");
      }

    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Registration failed";

      toast.error(message);
      console.error("Register Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* LEFT SIDE - BRANDING */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-700 via-cyan-600 to-teal-500 items-center justify-center text-white px-16">
        <div className="max-w-xl">
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Hospital Management System 🏥
          </h1>

          <p className="text-lg text-blue-100 leading-relaxed mb-8">
            Create your account to manage patients, doctors, bed allocations,
            appointments and medical records in one secure healthcare platform.
          </p>

          <ul className="space-y-3 text-blue-100 text-lg">
            <li>• Smart Patient Management</li>
            <li>• Bed Allocation System</li>
            <li>• Role-Based Access (Admin, Doctor, Receptionist)</li>
            <li>• Secure Medical Records</li>
          </ul>
        </div>
      </div>

      {/* RIGHT SIDE - REGISTER */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center bg-gray-50 px-6 lg:px-12">

        {/* Mobile Branding */}
        <div className="lg:hidden mb-6 text-center">
          <h1 className="text-3xl font-bold text-blue-700">
            HMS 🏥
          </h1>
          <p className="text-gray-500 text-sm">
            Hospital Management System
          </p>
        </div>

        {/* Register Card */}
        <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-2xl border border-gray-200">

          {/* Header */}
          <div className="mb-8 text-center lg:text-left">
            <h2 className="text-3xl font-bold text-gray-800">
              Create Account 🚀
            </h2>
            <p className="text-gray-500 mt-2">
              Register to access your hospital dashboard
            </p>
          </div>

          <form onSubmit={getInputData} className="space-y-6">

            {/* Full Name */}
            <div>
              <label className="text-sm font-semibold text-gray-700">
                Full Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                placeholder="Dr. John Doe"
                className="w-full mt-2 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition"
                required
              />
            </div>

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

            {/* Role Selector */}
            <div>
              <label className="text-sm font-semibold text-gray-700">
                Select Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full mt-2 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 outline-none transition bg-white"
              >
                <option value="DOCTOR">Doctor</option>
                <option value="ADMIN">Admin</option>
                <option value="RECEPTIONIST">Receptionist</option>
              </select>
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
                placeholder="Create a strong password"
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
              {loading ? "Creating Account..." : "Create Account"}
            </button>

            {/* Footer Link */}
            <p className="text-gray-500 text-sm text-center">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-blue-600 font-semibold hover:underline"
              >
                Login to Dashboard
              </Link>
            </p>
          </form>
        </div>

        {/* Footer */}
        <p className="mt-6 text-xs text-gray-400 text-center">
          © 2026 Hospital Management System • Secure Healthcare Platform
        </p>
      </div>
    </div>
  )
}

export default Register;