import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import PortalLayout from './components/PortalLayout';
import AuthPage from './pages/AuthPage';
import AdminDashboard from './pages/AdminDashboard';
import ComplaintDetail from './pages/ComplaintDetail';
import ComplaintList from './pages/ComplaintList';
import Profile from './pages/Profile';
import StudentDashboard from './pages/StudentDashboard';
import SubmitComplaint from './pages/SubmitComplaint';
import './App.css';

function Protected({ children, adminOnly = false, allowBoth = false }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="page-loader"><span className="button-spinner" /></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (!allowBoth && adminOnly && user.role !== 'Administrator') return <Navigate to="/dashboard" replace />;
  if (!allowBoth && !adminOnly && user.role === 'Administrator') return <Navigate to="/admin" replace />;
  return <PortalLayout>{children}</PortalLayout>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage />} />
      <Route path="/register" element={<AuthPage registerMode />} />
      <Route path="/dashboard" element={<Protected><StudentDashboard /></Protected>} />
      <Route path="/complaints/new" element={<Protected><SubmitComplaint /></Protected>} />
      <Route path="/complaints" element={<Protected><ComplaintList /></Protected>} />
      <Route path="/complaints/:id" element={<Protected><ComplaintDetail /></Protected>} />
      <Route path="/admin" element={<Protected adminOnly><AdminDashboard /></Protected>} />
      <Route path="/admin/complaints" element={<Protected adminOnly><ComplaintList admin /></Protected>} />
      <Route path="/admin/complaints/:id" element={<Protected adminOnly><ComplaintDetail admin /></Protected>} />
      <Route path="/profile" element={<Protected allowBoth><Profile /></Protected>} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
