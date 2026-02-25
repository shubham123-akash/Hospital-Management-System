import React, { useEffect, useState } from "react";
import axios from "axios";
import { USER_API_END_POINT } from "../utils/constant";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const User = () => {
  const [profile, setProfile] = useState(null);
  const [users, setUsers] = useState([]);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Fetch Logged-in User (ALWAYS safe)
  const fetchProfile = async () => {
    try {
      const res = await axios.get(
        `${USER_API_END_POINT}/profile`,
        { withCredentials: true }
      );

      if (res?.data) {
        setProfile(res.data);

        // Check role safely
        if (res.data.role === "ADMIN") {
          setIsAdmin(true);
          fetchAllUsers(); // only admin will call this
        }
      }
    } catch (error) {
      console.error("Profile Error:", error);

      // Only redirect logic should be in ProtectedRoute, not here
      toast.error("Unable to load profile");
    } finally {
      setLoadingProfile(false);
    }
  };

  // Fetch All Users (Admin only route)
  const fetchAllUsers = async () => {
    try {
      setLoadingUsers(true);

      const res = await axios.get(
        `${USER_API_END_POINT}/getAllUsers`,
        { withCredentials: true }
      );

      // Your backend returns array directly
      setUsers(res.data || []);
    } catch (error) {
      console.error("Users Fetch Error:", error);

      // If 403, user is not admin (not a login issue)
      if (error?.response?.status === 403) {
        toast.error("Admin access required");
        setIsAdmin(false);
      } else {
        toast.error("Failed to load users");
      }
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6">
            User Management 👥
          </h1>

          {/* 🔹 Logged-in User Profile (ALWAYS visible) */}
          <div className="bg-white p-6 rounded-xl shadow mb-6">
            <h2 className="text-xl font-semibold mb-4">
              Logged-in User Profile
            </h2>

            {loadingProfile ? (
              <p className="text-gray-600">Loading profile...</p>
            ) : profile ? (
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <p className="text-gray-500 text-sm">Name</p>
                  <p className="font-semibold">{profile.name}</p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Email</p>
                  <p className="font-semibold">{profile.email}</p>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Role</p>
                  <span
                    className={`px-3 py-1 rounded text-sm font-semibold ${
                      profile.role === "ADMIN"
                        ? "bg-red-100 text-red-600"
                        : profile.role === "DOCTOR"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {profile.role}
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-red-500">
                Failed to load profile
              </p>
            )}
          </div>

          {/* 🔹 All Users Section (Admin Only) */}
          <div className="bg-white rounded-xl shadow overflow-x-auto">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-xl font-semibold">
                All System Users
              </h2>

              {!isAdmin && (
                <span className="text-sm text-red-500 font-medium">
                  Admin Only
                </span>
              )}
            </div>

            {!isAdmin ? (
              <div className="p-6 text-center text-gray-600">
                Only ADMIN can view all users.
              </div>
            ) : loadingUsers ? (
              <p className="p-6 text-gray-600">Loading users...</p>
            ) : users.length === 0 ? (
              <p className="p-6 text-gray-600">No users found</p>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-200 text-gray-700">
                  <tr>
                    <th className="p-4 text-left">Name</th>
                    <th className="p-4 text-left">Email</th>
                    <th className="p-4 text-left">Role</th>
                    <th className="p-4 text-left">User ID</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user) => (
                    <tr
                      key={user._id}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="p-4 font-medium">
                        {user.name}
                      </td>
                      <td className="p-4">{user.email}</td>
                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded text-sm font-semibold ${
                            user.role === "ADMIN"
                              ? "bg-red-100 text-red-600"
                              : user.role === "DOCTOR"
                              ? "bg-green-100 text-green-600"
                              : "bg-yellow-100 text-yellow-600"
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="p-4 text-xs text-gray-500">
                        {user._id}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default User;