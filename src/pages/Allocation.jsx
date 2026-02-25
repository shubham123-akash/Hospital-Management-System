import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PATIENT_API_END_POINT,
  ALLOCATION_API_END_POINT,
} from "../utils/constant";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import AssignBedForm from "../components/allocation/AssignBedForm";
import AllocationTable from "../components/allocation/AllocationTable";

const Allocation = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPatients = async () => {
    try {
      const res = await axios.get(
        `${PATIENT_API_END_POINT}/getAllPatients`,
        { withCredentials: true }
      );

      if (res?.data?.success) {
        setPatients(res.data.patients);
      }
    } catch (error) {
      toast.error("Failed to fetch patients");
    } finally {
      setLoading(false);
    }
  };

  // Assign Bed (Controller: assignBed)
  const assignBed = async (patientId, bedType, resetForm) => {
    if (!patientId) return toast.error("Please select a patient");

    try {
      const res = await axios.post(
        `${ALLOCATION_API_END_POINT}/assignBed`,
        { patientId, bedType },
        { withCredentials: true }
      );

      if (res?.data?.success) {
        toast.success(res.data.message);
        resetForm();
        fetchPatients();
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Bed allocation failed"
      );
    }
  };

  // Release Allocation (Controller: releaseAllocation)
  const releaseBed = async (patientId) => {
    try {
      const res = await axios.post(
        `${ALLOCATION_API_END_POINT}/releaseBed`,
        { patientId },
        { withCredentials: true }
      );

      if (res?.data?.success) {
        toast.success(res.data.message);
        fetchPatients();
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Release failed"
      );
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6">
            Bed Allocation System 🏥
          </h1>

          <AssignBedForm
            patients={patients}
            onAssign={assignBed}
          />

          <AllocationTable
            patients={patients}
            loading={loading}
            onRelease={releaseBed}
          />
        </div>
      </div>
    </div>
  );
};

export default Allocation;