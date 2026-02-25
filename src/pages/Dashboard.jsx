import React, { useEffect, useState } from "react";
import axios from "axios";
import { USER_API_END_POINT, DASHBOARD_API_END_POINT } from "../utils/constant";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/profile`, {
        withCredentials: true,
      });

      if (res?.data) {
        setUser(res.data);
      }
    } catch (error) {
      console.error("Profile Fetch Error:", error);
      toast.error("Session expired. Please login again.");
      setUser(null);
    }
  };

  const fetchDashboardStats = async () => {
    try {
      const res = await axios.get(
        `${DASHBOARD_API_END_POINT}/stats`,
        { withCredentials: true }
      );

      if (res?.data?.data) {
        setStats(res.data.data);
      }
    } catch (error) {
      console.error("Dashboard Stats Error:", error);
      toast.error("Failed to load dashboard analytics");
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([fetchProfile(), fetchDashboardStats()]);
      setLoading(false);
    };

    loadData();
  }, []);

  // Loading Screen
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h2 className="text-xl font-semibold text-gray-600">
          Loading Dashboard...
        </h2>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h2 className="text-xl font-semibold text-red-500">
          Failed to load user profile
        </h2>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="hidden md:block">
        <Sidebar />
      </div>

      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          {/* Welcome Card */}
          <div className="bg-white p-6 rounded-2xl shadow mb-6">
            <h1 className="text-3xl font-bold text-gray-800">
              Welcome, {user.name} 👋
            </h1>
            <p className="text-gray-500 mt-2">
              Role: <span className="font-semibold">{user.role}</span>
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

            <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg">
              <h2 className="text-lg font-semibold">Total Patients</h2>
              <p className="text-3xl font-bold mt-2">
                {stats?.totalPatients ?? 0}
              </p>
            </div>

            <div className="bg-green-600 text-white p-6 rounded-2xl shadow-lg">
              <h2 className="text-lg font-semibold">Available Beds</h2>
              <p className="text-3xl font-bold mt-2">
                {stats?.availableBeds ?? 0}
              </p>
            </div>

            <div className="bg-red-600 text-white p-6 rounded-2xl shadow-lg">
              <h2 className="text-lg font-semibold">Occupied Beds</h2>
              <p className="text-3xl font-bold mt-2">
                {stats?.occupiedBeds ?? 0}
              </p>
            </div>

            <div className="bg-yellow-500 text-white p-6 rounded-2xl shadow-lg">
              <h2 className="text-lg font-semibold">Critical Patients</h2>
              <p className="text-3xl font-bold mt-2">
                {stats?.criticalPatients ?? 0}
              </p>
            </div>
          </div>

          {/* Info Section */}
          <div className="mt-6 bg-white p-6 rounded-2xl shadow">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Hospital Management Overview
            </h2>
            <p className="text-gray-600">
              Monitor hospital capacity, patient severity levels, and bed
              utilization in real time using this centralized dashboard.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;