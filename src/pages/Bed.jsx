import React, { useEffect, useState } from "react";
import axios from "axios";
import { BED_API_END_POINT } from "../utils/constant";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import BedForm from "../components/beds/BedForm";
import BedGrid from "../components/beds/BedGrid";

const Bed = () => {
  const [beds, setBeds] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch All Beds
  const fetchBeds = async () => {
    try {
      const res = await axios.get(`${BED_API_END_POINT}/getAllBeds`, {
        withCredentials: true,
      });

      if (res?.data?.success) {
        setBeds(res.data.beds);
      }
    } catch (error) {
      toast.error("Failed to fetch beds");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Create Bed
  const createBed = async (data, resetForm) => {
    try {
      const res = await axios.post(
        `${BED_API_END_POINT}/createBed`,
        data,
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      if (res?.data?.success) {
        toast.success(res.data.message);
        resetForm();
        fetchBeds();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to create bed");
    }
  };

  // Update Bed Status
  const updateStatus = async (bedId, status) => {
    try {
      const res = await axios.patch(
        `${BED_API_END_POINT}/updateBedStatus/${bedId}`,
        { status },
        { withCredentials: true }
      );

      if (res?.data?.success) {
        toast.success("Bed status updated");
        fetchBeds();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Status update failed");
    }
  };

  // Delete Bed (Admin Logic)
  const deleteBed = async (bedId) => {
    try {
      const res = await axios.delete(
        `${BED_API_END_POINT}/deleteBed/${bedId}`,
        { withCredentials: true }
      );

      if (res?.data?.success) {
        toast.success("Bed deleted successfully");
        fetchBeds();
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Cannot delete occupied bed"
      );
    }
  };

  useEffect(() => {
    fetchBeds();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6">
            Hospital Bed Management 🛏️
          </h1>

          <BedForm onCreate={createBed} />

          <BedGrid
            beds={beds}
            loading={loading}
            onUpdateStatus={updateStatus}
            onDelete={deleteBed}
          />
        </div>
      </div>
    </div>
  );
};

export default Bed;