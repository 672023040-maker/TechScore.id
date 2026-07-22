import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.errors?.email?.[0] ||
          err.response?.data?.message ||
          "Login gagal"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={wrapperStyle}>
      <div style={cardStyle}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={logoStyle}>T</div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#FACC15", marginBottom: 4 }}>
            TechScore.id
          </h1>
          <p style={{ color: "#9CA3AF", fontSize: 13, lineHeight: 1.5, marginTop: 8 }}>
            TechScore.id adalah platform ulasan dan penilaian teknisi serta tempat servis HP dan laptop di Indonesia. Melalui rating dan ulasan dari pelanggan, pengguna dapat menemukan layanan servis yang terpercaya, membandingkan kualitas pelayanan, dan memilih teknisi terbaik sesuai kebutuhan.
          </p>
          <p style={{ color: "#9CA3AF", fontSize: 14, marginTop: 16 }}>
            Masuk ke akun Anda untuk melanjutkan
          </p>
        </div>

        {error && <div style={errorStyle}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 18 }}>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              required
              style={inputStyle}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="contoh@email.com"
            />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              required
              style={inputStyle}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Masukkan password"
            />
          </div>
          <button type="submit" disabled={submitting} style={btnStyle}>
            {submitting ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: 20, color: "#9CA3AF", fontSize: 14 }}>
          Belum punya akun?{" "}
          <Link to="/register" style={{ color: "#FACC15", fontWeight: 600, textDecoration: "none" }}>
            Daftar Sekarang
          </Link>
        </p>
      </div>
    </div>
  );
}

const wrapperStyle = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#111827",
  padding: 16,
};

const cardStyle = {
  background: "#1F2937",
  padding: "36px 32px",
  borderRadius: "16px",
  boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
  width: "100%",
  maxWidth: "400px",
};

const logoStyle = {
  width: 48,
  height: 48,
  borderRadius: "12px",
  background: "#FACC15",
  color: "#111827",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 22,
  fontWeight: 700,
  marginBottom: 16,
};

const labelStyle = {
  display: "block",
  marginBottom: 6,
  fontWeight: 600,
  fontSize: 14,
  color: "#F3F4F6",
};

const inputStyle = {
  width: "100%",
  padding: "11px 14px",
  border: "1px solid #D1D5DB",
  borderRadius: "10px",
  fontSize: 14,
  color: "#F3F4F6",
  background: "#374151",
  outline: "none",
  boxSizing: "border-box",
  transition: "border 0.2s",
};

const btnStyle = {
  width: "100%",
  padding: "12px",
  background: "#FACC15",
  color: "#111827",
  border: "none",
  borderRadius: "10px",
  fontSize: 15,
  fontWeight: 600,
  cursor: "pointer",
  transition: "background 0.2s",
};

const errorStyle = {
  background: "#FEF2F2",
  color: "#DC2626",
  padding: "10px 14px",
  borderRadius: "8px",
  marginBottom: 18,
  fontSize: 14,
  border: "1px solid #FECACA",
};
