import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const roles = [
  { value: "pelanggan", label: "Pelanggan" },
  { value: "teknisi", label: "Teknisi" },
];

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
    role: "pelanggan",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await register(
        form.name,
        form.email,
        form.password,
        form.password_confirmation,
        form.role
      );
      navigate("/");
    } catch (err) {
      const errors = err.response?.data?.errors;
      if (errors) {
        const messages = Object.values(errors).flat();
        setError(messages.join(". "));
      } else {
        setError(err.response?.data?.message || "Registrasi gagal");
      }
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
            Daftar akun baru untuk mulai menggunakan aplikasi
          </p>
        </div>

        {error && <div style={errorStyle}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Nama Lengkap</label>
            <input
              type="text"
              required
              style={inputStyle}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Masukkan nama Anda"
            />
          </div>
          <div style={{ marginBottom: 16 }}>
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
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Daftar Sebagai</label>
            <select
              style={inputStyle}
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              {roles.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              required
              minLength={8}
              style={inputStyle}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Minimal 8 karakter"
            />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={labelStyle}>Konfirmasi Password</label>
            <input
              type="password"
              required
              minLength={8}
              style={inputStyle}
              value={form.password_confirmation}
              onChange={(e) =>
                setForm({ ...form, password_confirmation: e.target.value })
              }
              placeholder="Ulangi password"
            />
          </div>
          <button type="submit" disabled={submitting} style={btnStyle}>
            {submitting ? "Memproses..." : "Daftar"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: 20, color: "#6B7280", fontSize: 14 }}>
          Sudah punya akun?{" "}
          <Link to="/login" style={{ color: "#FACC15", fontWeight: 600, textDecoration: "none" }}>
            Masuk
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
  maxWidth: "420px",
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
  color: "#111827",
};

const inputStyle = {
  width: "100%",
  padding: "11px 14px",
  border: "1px solid #D1D5DB",
  borderRadius: "10px",
  fontSize: 14,
  color: "#111827",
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
