import React, { useState } from "react";

const PatientForm = ({ onCreate }) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [severityLevel, setSeverityLevel] = useState(1);
  const [creating, setCreating] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !age) return;

    setCreating(true);

    await onCreate(
      {
        name: name.trim(),
        age: Number(age),
        severityLevel: Number(severityLevel),
      },
      () => {
        setName("");
        setAge("");
        setSeverityLevel(1);
      }
    );

    setCreating(false);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow mb-6">
      <h2 className="text-xl font-semibold mb-4">
        Register New Patient
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Patient Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-3 rounded-lg w-full"
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="border p-3 rounded-lg w-full"
        />

        <select
          value={severityLevel}
          onChange={(e) => setSeverityLevel(e.target.value)}
          className="border p-3 rounded-lg"
        >
          <option value={1}>Severity 1 (Low)</option>
          <option value={2}>Severity 2 (Medium)</option>
          <option value={3}>Severity 3 (Critical)</option>
        </select>

        <button
          type="submit"
          disabled={creating}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-70"
        >
          {creating ? "Creating..." : "Add Patient"}
        </button>
      </form>
    </div>
  );
};

export default PatientForm;