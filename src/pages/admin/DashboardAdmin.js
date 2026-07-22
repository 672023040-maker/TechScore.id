import { useState, useEffect } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

export default function DashboardAdmin() {
  const { user } = useAuth();
  const [tab, setTab] = useState("dashboard");

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "32px 24px", fontFamily: "sans-serif" }}>
      <div style={headerStyle}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#111827", margin: 0 }}>Dashboard Admin</h1>
          <p style={{ color: "#6B7280", fontSize: 14, marginTop: 4 }}>Selamat datang, {user?.name}</p>
        </div>
      </div>
      <div style={{ marginBottom: 24, display: "flex", gap: 8, flexWrap: "wrap" }}>
        {["dashboard", "pesanan", "pembayaran", "ulasan", "teknisi", "users", "gaji"].map((t) => (
          <button key={t} onClick={() => setTab(t)} style={tabBtn(tab === t)}>
            {{ dashboard: "Dashboard", pesanan: "Pesanan", pembayaran: "Pembayaran", ulasan: "Ulasan", teknisi: "Teknisi", users: "Pengguna", gaji: "Gaji" }[t]}
          </button>
        ))}
      </div>
      <div style={contentCard}>
        {tab === "dashboard" && <AdminStats />}
        {tab === "pesanan" && <AdminPesanan />}
        {tab === "pembayaran" && <AdminPembayaran />}
        {tab === "ulasan" && <AdminUlasan />}
        {tab === "teknisi" && <AdminTeknisi />}
        {tab === "users" && <AdminUsers />}
        {tab === "gaji" && <AdminGaji />}
      </div>
    </div>
  );
}

function AdminStats() {
  const [stats, setStats] = useState(null);
  useEffect(() => { api.get("/admin/dashboard").then((res) => setStats(res.data.data)); }, []);
  if (!stats) return <p style={{ color: "#6B7280" }}>Memuat...</p>;
  const cards = [
    { label: "Pelanggan", value: stats.total_pelanggan, color: "#FACC15" },
    { label: "Teknisi", value: stats.total_teknisi, color: "#FACC15" },
    { label: "Pesanan", value: stats.total_pesanan, color: "#111827" },
    { label: "Pembayaran", value: `Rp${(stats.total_pembayaran || 0).toLocaleString()}`, color: "#111827" },
    { label: "Ulasan", value: stats.total_ulasan, color: "#374151" },
  ];
  return (
    <div>
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20, color: "#111827" }}>Ringkasan</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16 }}>
        {cards.map((c, i) => (
          <div key={i} style={{ background: "#F9FAFB", borderRadius: 12, padding: "18px 16px", borderLeft: `4px solid ${c.color}` }}>
            <p style={{ fontSize: 12, color: "#6B7280", fontWeight: 500 }}>{c.label}</p>
            <p style={{ fontSize: 22, fontWeight: 700, color: "#111827", marginTop: 4 }}>{c.value}</p>
          </div>
        ))}
      </div>
      {stats.pesanan_by_status && (
        <div style={{ marginTop: 24 }}>
          <h4 style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Pesanan per Status</h4>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {Object.entries(stats.pesanan_by_status).map(([s, total]) => <span key={s} style={smallBadge(s)}>{s}: {total}</span>)}
          </div>
        </div>
      )}
    </div>
  );
}

function AdminPesanan() {
  const [list, setList] = useState([]);
  const load = async () => { const res = await api.get("/admin/pesanan"); setList(res.data.data.data || []); };
  useEffect(() => { load(); }, []);
  const updateStatus = async (id, status) => { await api.put(`/admin/pesanan/${id}/status`, { status }); load(); };
  const handleDelete = async (id) => { if (!window.confirm("Hapus pesanan?")) return; await api.delete(`/admin/pesanan/${id}`); load(); };
  return (
    <div>
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: "#111827" }}>Semua Pesanan</h3>
      {list.length === 0 ? <p style={{ color: "#6B7280", fontSize: 14 }}>Tidak ada data.</p> : (
        list.map((p) => (
          <div key={p.id} style={listCard}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div><strong>{p.user?.name}</strong><span style={{ color: "#6B7280", marginLeft: 8, fontSize: 13 }}>→ {p.teknisi?.nama}</span><span style={smallBadge(p.status)}>{p.status}</span></div>
              <span style={{ fontWeight: 600, fontSize: 14 }}>Rp {parseInt(p.total_biaya).toLocaleString()}</span>
            </div>
            <p style={{ color: "#374151", fontSize: 13, marginTop: 6 }}>{p.deskripsi}</p>
            <p style={{ fontSize: 12, color: "#9CA3AF" }}>{p.tanggal_pemesanan}</p>
            <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
              {["pending", "diproses", "selesai", "dibatalkan"].map((s) => <button key={s} onClick={() => updateStatus(p.id, s)} style={miniBtn(s === p.status)}>{s}</button>)}
              <button onClick={() => handleDelete(p.id)} style={{ ...miniBtn(false), background: "#FEE2E2", color: "#DC2626" }}>Hapus</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

function AdminPembayaran() {
  const [list, setList] = useState([]);
  const load = async () => { const res = await api.get("/admin/pembayaran"); setList(res.data.data.data || []); };
  useEffect(() => { load(); }, []);
  const updateStatus = async (id, status) => { await api.put(`/admin/pembayaran/${id}/status`, { status }); load(); };
  return (
    <div>
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: "#111827" }}>Semua Pembayaran</h3>
      {list.length === 0 ? <p style={{ color: "#6B7280", fontSize: 14 }}>Tidak ada data.</p> : (
        list.map((p) => (
          <div key={p.id} style={listCard}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div><strong>{p.pesanan?.user?.name}</strong><span style={{ color: "#6B7280", marginLeft: 8, fontSize: 13 }}>→ {p.pesanan?.teknisi?.nama}</span><span style={smallBadge(p.status)}>{p.status}</span></div>
              <span style={{ fontWeight: 600 }}>Rp {parseInt(p.jumlah).toLocaleString()}</span>
            </div>
            <p style={{ fontSize: 13, color: "#6B7280", marginTop: 4 }}>{p.metode_pembayaran}</p>
            {p.nota && <p style={{ fontSize: 12, color: "#854D0E" }}>Nota: {p.nota.nomor_nota}</p>}
            <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
              {["menunggu", "dibayar", "gagal", "dikembalikan"].map((s) => <button key={s} onClick={() => updateStatus(p.id, s)} style={miniBtn(s === p.status)}>{s}</button>)}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

function AdminUlasan() {
  const [list, setList] = useState([]);
  const load = async () => { const res = await api.get("/admin/ulasan"); setList(res.data.data.data || []); };
  useEffect(() => { load(); }, []);
  const handleDelete = async (id) => { if (!window.confirm("Hapus ulasan?")) return; await api.delete(`/admin/ulasan/${id}`); load(); };
  return (
    <div>
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: "#111827" }}>Semua Ulasan</h3>
      {list.length === 0 ? <p style={{ color: "#6B7280", fontSize: 14 }}>Tidak ada data.</p> : (
        list.map((u) => (
          <div key={u.id} style={listCard}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div><strong>{u.nama_pengulas}</strong><span style={{ color: "#6B7280", marginLeft: 8, fontSize: 13 }}>({u.user?.name}) → {u.teknisi?.nama}</span></div>
              <span style={{ color: "#FACC15" }}>{"★".repeat(u.rating)}{"☆".repeat(5 - u.rating)}</span>
            </div>
            <p style={{ color: "#374151", fontSize: 14, marginTop: 8 }}>{u.komentar}</p>
            <button onClick={() => handleDelete(u.id)} style={{ ...miniBtn(false), background: "#FEE2E2", color: "#DC2626", marginTop: 8 }}>Hapus</button>
          </div>
        ))
      )}
    </div>
  );
}

function AdminTeknisi() {
  const [list, setList] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ nama: "", spesialisasi: "", no_telepon: "", alamat: "" });
  const [editingId, setEditingId] = useState(null);

  const load = async () => { const res = await api.get("/admin/teknisi"); setList(res.data.data || []); };
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) { await api.put(`/admin/teknisi/${editingId}`, form); } else { await api.post("/admin/teknisi", form); }
      setShowForm(false); setEditingId(null); setForm({ nama: "", spesialisasi: "", no_telepon: "", alamat: "" }); load();
    } catch (err) { alert("Gagal"); }
  };

  const handleEdit = (t) => { setEditingId(t.id); setForm({ nama: t.nama, spesialisasi: t.spesialisasi, no_telepon: t.no_telepon || "", alamat: t.alamat || "" }); setShowForm(true); };
  const handleDelete = async (id) => { if (!window.confirm("Hapus teknisi?")) return; await api.delete(`/admin/teknisi/${id}`); load(); };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, color: "#111827", margin: 0 }}>Data Teknisi</h3>
        <button onClick={() => { setShowForm(!showForm); setEditingId(null); setForm({ nama: "", spesialisasi: "", no_telepon: "", alamat: "" }); }} style={primaryBtn}>{showForm ? "Tutup" : "Tambah Teknisi"}</button>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit} style={{ background: "#F9FAFB", padding: 16, borderRadius: 10, marginBottom: 16 }}>
          <input placeholder="Nama" value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} style={miniInput} required />
          <input placeholder="Spesialisasi" value={form.spesialisasi} onChange={(e) => setForm({ ...form, spesialisasi: e.target.value })} style={miniInput} required />
          <input placeholder="No. Telepon" value={form.no_telepon} onChange={(e) => setForm({ ...form, no_telepon: e.target.value })} style={miniInput} />
          <input placeholder="Alamat" value={form.alamat} onChange={(e) => setForm({ ...form, alamat: e.target.value })} style={miniInput} />
          <button type="submit" style={primaryBtn}>{editingId ? "Simpan" : "Tambah"}</button>
        </form>
      )}
      {list.length === 0 ? <p style={{ color: "#6B7280", fontSize: 14 }}>Tidak ada data.</p> : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={thStyle}>Nama</th>
                <th style={thStyle}>Spesialisasi</th>
                <th style={thStyle}>No. Telepon</th>
                <th style={thStyle}>Rating</th>
                <th style={thStyle}>Ulasan</th>
                <th style={thStyle}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {list.map((t) => (
                <tr key={t.teknisi_id || t.id}>
                  <td style={tdStyle}>{t.nama}</td>
                  <td style={tdStyle}><span style={badgeStyle}>{t.spesialisasi}</span></td>
                  <td style={tdStyle}>{t.no_telepon || "-"}</td>
                  <td style={tdStyle}>{t.rata_rating || 0}</td>
                  <td style={tdStyle}>{t.total_ulasan || 0}</td>
                  <td style={tdStyle}>
                    <button onClick={() => handleEdit(t)} style={editBtnStyle}>Edit</button>
                    <button onClick={() => handleDelete(t.teknisi_id || t.id)} style={deleteBtnStyle}>Hapus</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function AdminUsers() {
  const [list, setList] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", role: "pelanggan", password: "", password_confirmation: "" });

  const load = async () => { const res = await api.get("/admin/users"); setList(res.data.data.data || []); };
  useEffect(() => { load(); }, []);

  const handleEdit = (u) => { setEditing(u.id); setForm({ name: u.name, email: u.email, role: u.role, password: "", password_confirmation: "" }); };
  const handleSave = async () => {
    try {
      await api.put(`/admin/users/${editing}`, form);
      setEditing(null); setForm({ name: "", email: "", role: "pelanggan", password: "", password_confirmation: "" }); load();
    } catch (err) { alert("Gagal"); }
  };
  const handleDelete = async (id) => { if (!window.confirm("Hapus user?")) return; await api.delete(`/admin/users/${id}`); load(); };

  return (
    <div>
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: "#111827" }}>Semua Pengguna</h3>
      {list.length === 0 ? <p style={{ color: "#6B7280", fontSize: 14 }}>Tidak ada data.</p> : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={thStyle}>Nama</th><th style={thStyle}>Email</th><th style={thStyle}>Role</th><th style={thStyle}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {list.map((u) => (
                <tr key={u.id}>
                  {editing === u.id ? (
                    <>
                      <td style={tdStyle}><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inlineInput} /></td>
                      <td style={tdStyle}><input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inlineInput} /></td>
                      <td style={tdStyle}>
                        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} style={inlineInput}>
                          <option value="pelanggan">Pelanggan</option><option value="teknisi">Teknisi</option><option value="admin">Admin</option>
                        </select>
                      </td>
                      <td style={tdStyle}>
                        <button onClick={handleSave} style={editBtnStyle}>Simpan</button>
                        <button onClick={() => setEditing(null)} style={deleteBtnStyle}>Batal</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td style={tdStyle}>{u.name}</td>
                      <td style={tdStyle}>{u.email}</td>
                      <td style={tdStyle}><span style={smallBadge(u.role)}>{u.role}</span></td>
                      <td style={tdStyle}>
                        <button onClick={() => handleEdit(u)} style={editBtnStyle}>Edit</button>
                        <button onClick={() => handleDelete(u.id)} style={deleteBtnStyle}>Hapus</button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function AdminGaji() {
  const [list, setList] = useState([]);
  useEffect(() => { api.get("/admin/gaji-teknisi").then((res) => setList(res.data.data || [])); }, []);
  const totalGaji = list.reduce((sum, t) => sum + t.total_gaji, 0);
  return (
    <div>
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: "#111827" }}>Perhitungan Gaji Teknisi</h3>
      <div style={{ background: "#F9FAFB", borderRadius: 10, padding: "14px 18px", marginBottom: 16 }}>
        <p style={{ fontSize: 14, color: "#6B7280" }}>Total Gaji Seluruh Teknisi</p>
        <p style={{ fontSize: 24, fontWeight: 700, color: "#111827" }}>Rp {totalGaji.toLocaleString()}</p>
      </div>
      {list.length === 0 ? <p style={{ color: "#6B7280", fontSize: 14 }}>Tidak ada data.</p> : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={thStyle}>Teknisi</th><th style={thStyle}>Spesialisasi</th><th style={thStyle}>Pesanan Selesai</th><th style={thStyle}>Gaji/Pesanan</th><th style={thStyle}>Total Gaji</th>
              </tr>
            </thead>
            <tbody>
              {list.map((t) => (
                <tr key={t.teknisi_id}>
                  <td style={tdStyle}>{t.nama}</td>
                  <td style={tdStyle}>{t.spesialisasi}</td>
                  <td style={tdStyle}>{t.total_pesanan_selesai}</td>
                  <td style={tdStyle}>Rp {(t.gaji_per_pesanan || 0).toLocaleString()}</td>
                  <td style={{ ...tdStyle, fontWeight: 600 }}>Rp {(t.total_gaji || 0).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const headerStyle = { background: "#FFFFFF", padding: "20px 24px", borderRadius: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.08)", marginBottom: 24 };
const contentCard = { background: "#FFFFFF", padding: 24, borderRadius: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.08)" };
const tabBtn = (active) => ({ padding: "10px 20px", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 14, background: active ? "#FACC15" : "#F3F4F6", color: active ? "#111827" : "#6B7280" });
const listCard = { border: "1px solid #E5E7EB", borderRadius: 10, padding: 14, marginBottom: 10, color: "#111827" };
const badgeStyle = { display: "inline-block", padding: "2px 10px", borderRadius: 20, background: "#FEF9C3", color: "#854D0E", fontSize: 12, fontWeight: 500, marginLeft: 8 };
const miniInput = { padding: "9px 12px", border: "1px solid #D1D5DB", borderRadius: 8, fontSize: 13, outline: "none", width: "100%", boxSizing: "border-box", marginBottom: 8 };
const inlineInput = { padding: "6px 8px", border: "1px solid #D1D5DB", borderRadius: 6, fontSize: 13, outline: "none", width: "100%", boxSizing: "border-box" };
const primaryBtn = { padding: "8px 16px", background: "#FACC15", color: "#111827", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 500 };
const editBtnStyle = { marginRight: 6, border: "none", background: "#FEF9C3", color: "#854D0E", cursor: "pointer", fontSize: 13, fontWeight: 500, padding: "4px 12px", borderRadius: 6 };
const deleteBtnStyle = { border: "none", background: "#FEF2F2", color: "#DC2626", cursor: "pointer", fontSize: 13, fontWeight: 500, padding: "4px 12px", borderRadius: 6 };
const miniBtn = (active) => ({ padding: "4px 10px", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 11, fontWeight: 600, background: active ? "#FACC15" : "#F3F4F6", color: active ? "#111827" : "#6B7280" });
const smallBadge = (status) => ({ display: "inline-block", padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600, marginLeft: 8, background: status === "selesai" || status === "dibayar" ? "#D1FAE5" : status === "diproses" ? "#FEF9C3" : status === "dibatalkan" || status === "gagal" ? "#FEE2E2" : "#FEF9C3", color: status === "selesai" || status === "dibayar" ? "#065F46" : status === "diproses" ? "#854D0E" : status === "dibatalkan" || status === "gagal" ? "#991B1B" : "#854D0E" });
const thStyle = { textAlign: "left", borderBottom: "2px solid #E5E7EB", padding: "10px 8px", fontSize: 13, fontWeight: 600, color: "#6B7280" };
const tdStyle = { borderBottom: "1px solid #F3F4F6", padding: "10px 8px", fontSize: 14, color: "#111827" };
