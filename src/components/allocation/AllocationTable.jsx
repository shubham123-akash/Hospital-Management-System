import React from "react";
import AllocationRow from "./AllocationRow";

const AllocationTable = ({ patients, loading, onRelease }) => {
  if (loading) {
    return <p className="text-gray-600">Loading patients...</p>;
  }

  if (patients.length === 0) {
    return <p className="text-gray-600">No patients found</p>;
  }

  return (
    <div className="bg-white rounded-xl shadow overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-4 text-left">Patient</th>
            <th className="p-4 text-left">Status</th>
            <th className="p-4 text-left">Assigned Bed</th>
            <th className="p-4 text-left">Action</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((patient) => (
            <AllocationRow
              key={patient._id}
              patient={patient}
              onRelease={onRelease}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllocationTable;