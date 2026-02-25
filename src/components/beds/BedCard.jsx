import React from "react";

const BedCard = ({ bed, onUpdateStatus, onDelete }) => {
  const getStatusColor = () => {
    if (bed.status === "AVAILABLE") return "text-green-600";
    if (bed.status === "OCCUPIED") return "text-red-600";
    return "text-yellow-600";
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow border">
      <h2 className="text-lg font-semibold">
        Bed #{bed.bedNumber}
      </h2>

      <p className="text-gray-600 mt-2">
        Type: <span className="font-medium">{bed.type}</span>
      </p>

      <p className="mt-2">
        Status:{" "}
        <span className={`font-semibold ${getStatusColor()}`}>
          {bed.status}
        </span>
      </p>

      {bed.assignedPatient && (
        <p className="text-sm text-gray-500 mt-2">
          Patient: {bed.assignedPatient.name} (
          Severity: {bed.assignedPatient.severityLevel})
        </p>
      )}

      {/* STATUS CONTROL */}
      <div className="mt-4">
        <label className="text-sm font-medium text-gray-700">
          Change Status:
        </label>
        <select
          className="w-full mt-2 border p-2 rounded-lg"
          value={bed.status}
          onChange={(e) =>
            onUpdateStatus(bed._id, e.target.value)
          }
        >
          <option value="AVAILABLE">AVAILABLE</option>
          <option value="CLEANING">CLEANING</option>
          <option value="OCCUPIED">OCCUPIED</option>
        </select>
      </div>

      {/* DELETE BUTTON (Controller Rule Applied) */}
      <button
        onClick={() => onDelete(bed._id)}
        className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 disabled:opacity-50"
        disabled={bed.status === "OCCUPIED"}
      >
        {bed.status === "OCCUPIED"
          ? "Cannot Delete (Occupied)"
          : "Delete Bed"}
      </button>
    </div>
  );
};

export default BedCard;