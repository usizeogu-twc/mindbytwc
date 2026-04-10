import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Diagnosis from './pages/Diagnosis'
import DiagnosisResults from './pages/DiagnosisResults'
import Mentor from './pages/Mentor'
import AnchorNetwork from './pages/AnchorNetwork'
import Productivity from './pages/Productivity'
import Books from './pages/Books'
import Dashboard from './pages/Dashboard'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/diagnosis" element={<Diagnosis />} />
      <Route path="/results" element={<DiagnosisResults />} />
      <Route path="/mentor" element={<Mentor />} />
      <Route path="/anchor" element={<AnchorNetwork />} />
      <Route path="/productivity" element={<Productivity />} />
      <Route path="/books" element={<Books />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
