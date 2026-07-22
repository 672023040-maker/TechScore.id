import { Routes, Route, useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPelanggan from "./pages/pelanggan/DashboardPelanggan";
import DashboardTeknisi from "./pages/teknisi/DashboardTeknisi";
import DashboardAdmin from "./pages/admin/DashboardAdmin";

function RoleRouter() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div>
      <div style={navStyle}>
        <span style={{ fontSize: 14, fontWeight: 600, color: "#FFFFFF" }}>
          {user?.name} ({user?.role})
        </span>
        <button onClick={handleLogout} style={logoutBtnStyle}>
          Keluar
        </button>
      </div>
      {user?.role === "pelanggan" && <DashboardPelanggan />}
      {user?.role === "teknisi" && <DashboardTeknisi />}
      {user?.role === "admin" && <DashboardAdmin />}
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <RoleRouter />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

const navStyle = {
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "center",
  gap: 12,
  padding: "12px 24px",
  background: "#111827",
  borderBottom: "1px solid #374151",
  fontFamily: "sans-serif",
};

const logoutBtnStyle = {
  padding: "8px 16px",
  background: "#FACC15",
  color: "#111827",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: 13,
  fontWeight: 500,
};
