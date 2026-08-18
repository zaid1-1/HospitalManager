function PatientItem({ patient, index, onDeletePatient }) {
  return (
    <div>
      <p>
        Name: {patient.name} | Age: {patient.age} | Department:{" "}
        {patient.department} |{" "}
        <button onClick={() => onDeletePatient(index)}>
          Delete
        </button>
      </p>
    </div>
  );
}

export default PatientItem;