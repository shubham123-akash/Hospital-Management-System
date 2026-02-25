import React from "react";
import PatientRow from "./PatientRow";

const PatientTable = ({
  patients,
  loading,
  onUpdateSeverity,
  onUpdateStatus,
  onDelete,
}) => {
  if (loading) {
    return <p className="text-gray-600">Loading patients...</p>;
  }

  if (patients.length === 0) {
    return <p className="text-gray-600">No patients found</p>;
  }

  return (
    <div className="bg-white rounded-xl shadow overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-200 text-gray-700">
          <tr>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">Age</th>
            <th className="p-4 text-left">Severity</th>
            <th className="p-4 text-left">Status</th>
            <th className="p-4 text-left">Assigned Bed</th>
            <th className="p-4 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((patient) => (
            <PatientRow
              key={patient._id}
              patient={patient}
              onUpdateSeverity={onUpdateSeverity}
              onUpdateStatus={onUpdateStatus}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientTable;