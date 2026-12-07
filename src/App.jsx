import { useSelector } from 'react-redux';
import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import APIs from './pages/APIs';
import AddAPI from './pages/AddAPI';
import EditAPI from './pages/EditAPI';
import APIHistory from './pages/APIHistory';

function App() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  if (!isAuthenticated) return <Login />;

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/apis" element={<APIs />} />
      <Route path="/add-api" element={<AddAPI />} />
      <Route path="/edit-api" element={<EditAPI />} />
      <Route path="/api-history" element={<APIHistory />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
