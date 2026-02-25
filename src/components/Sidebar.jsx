import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const navLinkClass = (path) =>
    `px-3 py-2 rounded-lg font-medium transition ${
      location.pathname === path
        ? "bg-blue-100 text-blue-600"
        : "text-gray-700 hover:bg-gray-100 hover:text-blue-600"
    }`;

  return (
    <div className="h-screen w-64 bg-white shadow-lg p-5 flex flex-col justify-between">
      {/* Top Section */}
      <div>
        <h2 className="text-2xl font-bold text-blue-600 mb-8">
          HMS 🏥
        </h2>

        <nav className="flex flex-col gap-2">
          <Link to="/" className={navLinkClass("/")}>
            📊 Dashboard
          </Link>

          <Link to="/beds" className={navLinkClass("/beds")}>
            🛏️ Beds
          </Link>

          <Link to="/patients" className={navLinkClass("/patients")}>
            👨‍⚕️ Patients
          </Link>

          <Link to="/allocation" className={navLinkClass("/allocation")}>
            🏥 Allocation
          </Link>

          <Link to="/users" className={navLinkClass("/users")}>
            👥 Users
          </Link>
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="text-xs text-gray-400">
        <p className="font-semibold">Hospital Management System</p>
        <p>v1.0</p>
      </div>
    </div>
  );
};

export default Sidebar;