import PatientItem from "./PatientItem";

function PatientList({ patients, onDeletePatient }) {
  return (
    <div>
      <h2 style={{ marginTop: "20px" }}>Patients</h2>

      {patients.length === 0 ? (
        <p>No patients yet</p>
      ) : (
        patients.map((patient, index) => (
          <PatientItem 
            key={index} 
            patient={patient} 
            index={index} 
            onDeletePatient={onDeletePatient} 
          />
        ))
      )}
    </div>
  );
}

export default PatientList;