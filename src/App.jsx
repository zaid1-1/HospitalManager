import { useState } from 'react'
import PatientForm from './components/PatientForm'
import PatientList from './components/PatientList';

function App() {
  const [patients, setPatients] = useState([]);

  const addPatient = (newPatient) => {
    setPatients([...patients, newPatient]);
  };

  const deletePatient = (indexToDelete) => {
    const updatedPatients = patients.filter((patient, i) => i !== indexToDelete);
    setPatients(updatedPatients);
  };

  return (
    <div>
      <h1>Hospital Manager App</h1>
      <PatientForm onAddPatient={addPatient} />
      <PatientList patients={patients} onDeletePatient={deletePatient} />
    </div>
  )
}

export default App
