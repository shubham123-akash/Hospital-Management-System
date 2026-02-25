import React, { useState } from "react";

const AssignBedForm = ({ patients, onAssign }) => {
  const [selectedPatient, setSelectedPatient] = useState("");
  const [bedType, setBedType] = useState("GENERAL");

  // Only show non-admitted patients (smart UX)
  const eligiblePatients = patients.filter(
    (p) => p.status !== "ADMITTED"
  );

  const handleAssign = () => {
    onAssign(selectedPatient, bedType, () => {
      setSelectedPatient("");
      setBedType("GENERAL");
    });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mb-6">
      <h2 className="text-lg font-semibold mb-4">
        Assign Bed to Patient
      </h2>

      <div className="flex flex-col md:flex-row gap-4">
        <select
          value={selectedPatient}
          onChange={(e) => setSelectedPatient(e.target.value)}
          className="border p-3 rounded-lg w-full"
        >
          <option value="">Select Patient</option>
          {eligiblePatients.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name} ({p.status})
            </option>
          ))}
        </select>

        <select
          value={bedType}
          onChange={(e) => setBedType(e.target.value)}
          className="border p-3 rounded-lg"
        >
          <option value="GENERAL">General</option>
          <option value="ICU">ICU</option>
          <option value="PRIVATE">Private</option>
        </select>

        <button
          onClick={handleAssign}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Assign Bed
        </button>
      </div>
    </div>
  );
};

export default AssignBedForm;