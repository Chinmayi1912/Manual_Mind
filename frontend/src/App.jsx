
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import MachineSelection from "./pages/MachineSelection";
import Assistant from "./pages/Assistant";
import PDFViewer from "./pages/PDFViewer";
import History from "./pages/History";
import SupervisorDashboard from "./pages/SupervisorDashboard";

import "./App.css";

// Admin-only route protection
function AdminOnly({ children }) {
  const role = (
    localStorage.getItem("userRole") || ""
  ).toLowerCase();

  if (role !== "admin") {
    return <Navigate to="/machines" replace />;
  }

  return children;
}

// Supervisor-only route protection
function SupervisorOnly({ children }) {
  const role = (
    localStorage.getItem("userRole") || ""
  ).toLowerCase();

  if (role !== "supervisor") {
    return <Navigate to="/machines" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/admin"
          element={
            <AdminOnly>
              <AdminDashboard />
            </AdminOnly>
          }
        />

        <Route
          path="/machines"
          element={<MachineSelection />}
        />

        <Route
          path="/assistant"
          element={<Assistant />}
        />

        <Route
          path="/pdf-viewer"
          element={
            <AdminOnly>
              <PDFViewer />
            </AdminOnly>
          }
        />

        <Route
          path="/history"
          element={<History />}
        />

        <Route
          path="/supervisor"
          element={
            <SupervisorOnly>
              <SupervisorDashboard />
            </SupervisorOnly>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
