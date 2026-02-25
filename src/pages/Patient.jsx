import React, { useEffect, useState } from "react";
import axios from "axios";
import { PATIENT_API_END_POINT } from "../utils/constant";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import PatientForm from "../components/patients/PatientForm";
import PatientTable from "../components/patients/PatientTable";

const Patient = () => {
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
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Create Patient
  const createPatient = async (data, resetForm) => {
    try {
      const res = await axios.post(
        `${PATIENT_API_END_POINT}/createPatient`,
        data,
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      if (res?.data?.success) {
        toast.success(res.data.message);
        resetForm();
        fetchPatients();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to create patient");
    }
  };

  // Update Severity
  const updateSeverity = async (id, severityLevel) => {
    try {
      const res = await axios.patch(
        `${PATIENT_API_END_POINT}/updateSeverity/${id}`,
        { severityLevel: Number(severityLevel) },
        { withCredentials: true }
      );

      if (res?.data?.success) {
        toast.success("Severity updated");
        fetchPatients();
      }
    } catch (error) {
      toast.error("Severity update failed");
    }
  };

  // Update Status
  const updateStatus = async (id, status) => {
    try {
      const res = await axios.patch(
        `${PATIENT_API_END_POINT}/updatePatientStatus/${id}`,
        { status },
        { withCredentials: true }
      );

      if (res?.data?.success) {
        toast.success("Patient status updated");
        fetchPatients();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Invalid status transition");
    }
  };

  // Delete Patient
  const deletePatient = async (id) => {
    try {
      const res = await axios.delete(
        `${PATIENT_API_END_POINT}/deletePatient/${id}`,
        { withCredentials: true }
      );

      if (res?.data?.success) {
        toast.success("Patient deleted successfully");
        fetchPatients();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Delete failed");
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
            Patients Management 👨‍⚕️
          </h1>

          <PatientForm onCreate={createPatient} />

          <PatientTable
            patients={patients}
            loading={loading}
            onUpdateSeverity={updateSeverity}
            onUpdateStatus={updateStatus}
            onDelete={deletePatient}
          />
        </div>
      </div>
    </div>
  );
};

export default Patient;