import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import PatientSignUp from './pages/PatientSignUp'
import PatientSignIn from './pages/PatientSignIn'
import PatientDashboard from './pages/PatientDashboard'
import DoctorSignUp from './pages/DoctorSignUp'

function App() {
  const [currentPatient, setCurrentPatient] = useState(null)

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/patient/signup" element={<PatientSignUp setCurrentPatient={setCurrentPatient} />} />
        <Route path="/patient/signin" element={<PatientSignIn setCurrentPatient={setCurrentPatient} />} />
        <Route
          path="/patient/dashboard"
          element={
            currentPatient
              ? <PatientDashboard patient={currentPatient} setCurrentPatient={setCurrentPatient} />
              : <Navigate to="/patient/signin" replace />
          }
        />
        <Route path="/doctor/signup" element={<DoctorSignUp />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
