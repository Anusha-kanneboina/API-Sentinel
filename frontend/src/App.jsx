
import { useSelector } from 'react-redux';
import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import APIs from './pages/APIs';
import AddAPI from './pages/AddAPI';
import EditAPI from './pages/EditAPI';
import APIHistory from './pages/APIHistory';
import Companies from './pages/Companies';

function App() {
  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  return (
    <Routes>
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />}
      />

      <Route
        path="/register"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Register />}
      />

      <Route
        path="/"
        element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />}
      />

      <Route
        path="/dashboard"
        element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/companies"
        element={
          isAuthenticated
            ? <Companies />
            : <Navigate to="/login" replace />
        }
      />

      <Route
        path="/apis"
        element={isAuthenticated ? <APIs /> : <Navigate to="/login" replace />}
      />

      <Route
        path="/add-api"
        element={isAuthenticated ? <AddAPI /> : <Navigate to="/login" replace />}
      />

      <Route
        path="/edit-api"
        element={isAuthenticated ? <EditAPI /> : <Navigate to="/login" replace />}
      />

      <Route
        path="/api-history"
        element={isAuthenticated ? <APIHistory /> : <Navigate to="/login" replace />}
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
