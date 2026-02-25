import React, { useState } from "react";

const BedForm = ({ onCreate }) => {
  const [bedNumber, setBedNumber] = useState("");
  const [type, setType] = useState("GENERAL");
  const [creating, setCreating] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!bedNumber || !type) return;

    setCreating(true);

    await onCreate(
      {
        bedNumber: bedNumber.trim(),
        type,
      },
      () => {
        setBedNumber("");
        setType("GENERAL");
      }
    );

    setCreating(false);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mb-6">
      <h2 className="text-xl font-semibold mb-4">
        Create New Bed
      </h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col md:flex-row gap-4"
      >
        <input
          type="text"
          placeholder="Enter Bed Number (e.g. B101)"
          value={bedNumber}
          onChange={(e) => setBedNumber(e.target.value)}
          className="border p-3 rounded-lg w-full"
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border p-3 rounded-lg"
        >
          <option value="GENERAL">General</option>
          <option value="ICU">ICU</option>
          <option value="PRIVATE">Private</option>
        </select>

        <button
          type="submit"
          disabled={creating}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-70"
        >
          {creating ? "Creating..." : "Create Bed"}
        </button>
      </form>
    </div>
  );
};

export default BedForm;