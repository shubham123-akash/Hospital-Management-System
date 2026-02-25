import React from "react";
import BedCard from "./BedCard";

const BedGrid = ({ beds, loading, onUpdateStatus, onDelete }) => {
  if (loading) {
    return <p className="text-gray-600">Loading beds...</p>;
  }

  if (beds.length === 0) {
    return <p className="text-gray-600">No beds available</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {beds.map((bed) => (
        <BedCard
          key={bed._id}
          bed={bed}
          onUpdateStatus={onUpdateStatus}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default BedGrid;