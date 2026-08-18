import { useState } from "react";

function PatientForm({ onAddPatient }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [department, setDepartment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !age || !department) return;

    const newPatient = { name, age, department };
    
    onAddPatient(newPatient);

    setName("");
    setAge("");
    setDepartment("");
  };

  return (
    <div>
      <h2>Add a Patient</h2>

      <form onSubmit={handleSubmit}>
        <input
          style={{ marginLeft: "10px" }}
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={{ marginLeft: "10px" }}
          type="text"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <input
          style={{ marginLeft: "10px" }}
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <button type="submit" style={{ marginLeft: "10px" }}>
          Add Patient
        </button>
      </form>

    </div>
  );
}

export default PatientForm;