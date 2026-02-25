import React from "react";

const PatientRow = ({
  patient,
  onUpdateSeverity,
  onUpdateStatus,
  onDelete,
}) => {
  return (
    <tr className="border-b">
      <td className="p-4 font-medium">{patient.name}</td>

      <td className="p-4">{patient.age}</td>

      <td className="p-4">
        <select
          value={patient.severityLevel}
          onChange={(e) =>
            onUpdateSeverity(patient._id, e.target.value)
          }
          className="border p-2 rounded"
        >
          <option value={1}>1</option>
          <option value={2}>2</option>
          <option value={3}>3</option>
        </select>
      </td>

      <td className="p-4">
        <select
          value={patient.status}
          onChange={(e) =>
            onUpdateStatus(patient._id, e.target.value)
          }
          className="border p-2 rounded"
        >
          <option value="REGISTERED">REGISTERED</option>
          <option value="WAITING">WAITING</option>
          <option value="ADMITTED">ADMITTED</option>
          <option value="DISCHARGED">DISCHARGED</option>
        </select>
      </td>

      <td className="p-4">
        {patient.assignedBed
          ? `Bed #${patient.assignedBed.bedNumber}`
          : "Not Assigned"}
      </td>

      <td className="p-4">
        <button
          onClick={() => onDelete(patient._id)}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Delete
        </button>
      </td>
    </tr>
  );
};

export default PatientRow;