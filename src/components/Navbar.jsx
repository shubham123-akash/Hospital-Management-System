import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-gray-800">
        HMS Dashboard
      </h1>

      <button
        onClick={() => navigate("/login")}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar; // 🚨 VERY IMPORTANT