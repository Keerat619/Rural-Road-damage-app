import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import ReportForm from './pages/ReportForm';
import CitizenDashboard from './pages/CitizenDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ComplaintDetail from './pages/ComplaintDetail';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <Routes>
          {/* Landing Page - has its own navbar integrated */}
          <Route path="/" element={
            <>
              <Navbar />
              <LandingPage />
            </>
          } />
          
          {/* Report Form */}
          <Route path="/report" element={
            <>
              <Navbar />
              <ReportForm />
            </>
          } />
          
          {/* Citizen Dashboard */}
          <Route path="/dashboard" element={
            <>
              <Navbar />
              <CitizenDashboard />
            </>
          } />
          
          {/* Complaint Detail */}
          <Route path="/complaint/:id" element={
            <>
              <Navbar />
              <ComplaintDetail />
            </>
          } />
          
          {/* Admin Dashboard - no navbar */}
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}
