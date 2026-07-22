import { useState, useEffect } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

export default function DashboardTeknisi() {
  const { user } = useAuth();
  const [tab, setTab] = useState("pesanan");

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 24px", fontFamily: "sans-serif" }}>
      <div style={headerStyle}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#111827", margin: 0 }}>Dashboard Teknisi</h1>
          <p style={{ color: "#6B7280", fontSize: 14, marginTop: 4 }}>Selamat datang, {user?.name}</p>
        </div>
      </div>
      <div style={{ marginBottom: 24, display: "flex", gap: 8 }}>
        {["pesanan", "ulasan"].map((t) => (
          <button key={t} onClick={() => setTab(t)} style={tabBtn(tab === t)}>
            {{ pesanan: "Pesanan Masuk", ulasan: "Ulasan" }[t]}
          </button>
        ))}
      </div>
      <div style={contentCard}>
        {tab === "pesanan" && <PesananMasuk />}
        {tab === "ulasan" && <UlasanMasuk />}
      </div>
    </div>
  );
}

function PesananMasuk() {
  const [list, setList] = useState([]);
  const [message, setMessage] = useState("");

  const load = async () => {
    try {
      const res = await api.get("/teknisi-dashboard/pesanan");
      if (res.data.message) setMessage(res.data.message);
      setList(res.data.data?.data || res.data.data || []);
    } catch {
      setMessage("Gagal memuat data.");
    }
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/teknisi-dashboard/pesanan/${id}/status`, { status });
      load();
    } catch (err) { alert(err.response?.data?.message || "Gagal"); }
  };

  if (message && list.length === 0) {
    return (
      <div>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: "#111827" }}>Daftar Pesanan dari Pelanggan</h3>
        <div style={infoBox}>{message}</div>
      </div>
    );
  }

  return (
    <div>
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: "#111827" }}>Daftar Pesanan dari Pelanggan</h3>
      {list.length === 0 ? <p style={{ color: "#6B7280", fontSize: 14 }}>Belum ada pesanan masuk.</p> : (
        list.map((p) => (
          <div key={p.id} style={listCard}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <strong style={{ color: "#111827" }}>{p.user?.name}</strong>
                <span style={statusBadge(p.status)}>{p.status}</span>
              </div>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Rp {parseInt(p.total_biaya).toLocaleString()}</span>
            </div>
            <p style={{ color: "#374151", fontSize: 14, marginTop: 8 }}>{p.deskripsi}</p>
            <p style={{ fontSize: 12, color: "#9CA3AF" }}>Tanggal: {p.tanggal_pemesanan}</p>
            <p style={{ fontSize: 12, color: "#6B7280" }}>Email: {p.user?.email}</p>
            {p.status === "pending" && (
              <button onClick={() => updateStatus(p.id, "diproses")} style={primaryBtn}>Proses</button>
            )}
            {p.status === "diproses" && (
              <button onClick={() => updateStatus(p.id, "selesai")} style={primaryBtn}>Selesaikan</button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

function UlasanMasuk() {
  const [list, setList] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/teknisi-dashboard/ulasan").then((res) => {
      if (res.data.message) setMessage(res.data.message);
      setList(res.data.data?.data || res.data.data || []);
    });
  }, []);

  if (message && list.length === 0) {
    return (
      <div>
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: "#111827" }}>Ulasan dari Pelanggan</h3>
        <div style={infoBox}>{message}</div>
      </div>
    );
  }

  return (
    <div>
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: "#111827" }}>Ulasan dari Pelanggan</h3>
      {list.length === 0 ? <p style={{ color: "#6B7280", fontSize: 14 }}>Belum ada ulasan.</p> : (
        list.map((u) => (
          <div key={u.id} style={listCard}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <strong style={{ color: "#111827" }}>{u.user?.name || u.nama_pengulas}</strong>
              <span style={{ color: "#FACC15" }}>{"★".repeat(u.rating)}{"☆".repeat(5 - u.rating)}</span>
            </div>
            <p style={{ color: "#374151", fontSize: 14, marginTop: 8 }}>{u.komentar}</p>
            {u.tanggal_servis && <p style={{ fontSize: 12, color: "#9CA3AF", marginTop: 4 }}>Tanggal servis: {u.tanggal_servis}</p>}
          </div>
        ))
      )}
    </div>
  );
}

const headerStyle = { background: "#FFFFFF", padding: "20px 24px", borderRadius: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.08)", marginBottom: 24 };
const contentCard = { background: "#FFFFFF", padding: 24, borderRadius: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.08)" };
const tabBtn = (active) => ({ padding: "10px 20px", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 14, background: active ? "#FACC15" : "#F3F4F6", color: active ? "#111827" : "#6B7280" });
const listCard = { border: "1px solid #E5E7EB", borderRadius: 10, padding: 14, marginBottom: 10 };
const primaryBtn = { padding: "8px 16px", background: "#FACC15", color: "#111827", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 500, marginTop: 8 };
const infoBox = { background: "#FEF9C3", border: "1px solid #FDE68A", borderRadius: 10, padding: "16px 20px", fontSize: 14, color: "#854D0E" };

const statusBadge = (status) => ({ display: "inline-block", padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600, marginLeft: 8, background: status === "selesai" ? "#D1FAE5" : status === "diproses" ? "#FEF9C3" : status === "dibatalkan" ? "#FEE2E2" : "#FEF9C3", color: status === "selesai" ? "#065F46" : status === "diproses" ? "#854D0E" : status === "dibatalkan" ? "#991B1B" : "#854D0E" });
