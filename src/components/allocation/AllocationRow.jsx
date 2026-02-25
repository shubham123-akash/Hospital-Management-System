import React from "react";

const AllocationRow = ({ patient, onRelease }) => {
  return (
    <tr className="border-b">
      <td className="p-4 font-medium">{patient.name}</td>

      <td className="p-4">
        <span
          className={`font-semibold ${
            patient.status === "ADMITTED"
              ? "text-green-600"
              : patient.status === "DISCHARGED"
              ? "text-gray-500"
              : "text-yellow-600"
          }`}
        >
          {patient.status}
        </span>
      </td>

      <td className="p-4">
        {patient.assignedBed
          ? `Bed #${patient.assignedBed.bedNumber}`
          : "Not Assigned"}
      </td>

      <td className="p-4">
        {patient.status === "ADMITTED" ? (
          <button
            onClick={() => onRelease(patient._id)}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Release & Discharge
          </button>
        ) : (
          <span className="text-gray-400 text-sm">
            No Active Allocation
          </span>
        )}
      </td>
    </tr>
  );
};

export default AllocationRow;