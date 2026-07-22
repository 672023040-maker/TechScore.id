import { useState, useEffect } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

export default function DashboardPelanggan() {
  const { user } = useAuth();
  const [tab, setTab] = useState("teknisi");

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 24px", fontFamily: "sans-serif" }}>
      <div style={headerStyle}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#111827", margin: 0 }}>
            Dashboard Pelanggan
          </h1>
          <p style={{ color: "#6B7280", fontSize: 14, marginTop: 4 }}>
            Selamat datang, {user?.name}
          </p>
        </div>
      </div>
      <div style={{ marginBottom: 24, display: "flex", gap: 8, flexWrap: "wrap" }}>
        {["teknisi", "pesanan", "ulasan"].map((t) => (
          <button key={t} onClick={() => setTab(t)} style={tabBtn(tab === t)}>
            {{ teknisi: "Pesan Teknisi", pesanan: "Pesanan Saya", ulasan: "Ulasan Saya" }[t]}
          </button>
        ))}
      </div>
      <div style={contentCard}>
        {tab === "teknisi" && <PesanTeknisi />}
        {tab === "pesanan" && <PesananSaya />}
        {tab === "ulasan" && <UlasanSaya />}
      </div>
    </div>
  );
}

const servisHP = [
  { jenis: "Ganti layar", tarif: "Rp300.000 – Rp2.500.000" },
  { jenis: "Ganti touchscreen", tarif: "Rp200.000 – Rp800.000" },
  { jenis: "Ganti baterai", tarif: "Rp150.000 – Rp800.000" },
  { jenis: "Ganti charging port", tarif: "Rp100.000 – Rp400.000" },
  { jenis: "Perbaikan tombol power", tarif: "Rp75.000 – Rp250.000" },
  { jenis: "Perbaikan tombol volume", tarif: "Rp75.000 – Rp250.000" },
  { jenis: "Perbaikan speaker", tarif: "Rp100.000 – Rp300.000" },
  { jenis: "Perbaikan mikrofon", tarif: "Rp100.000 – Rp300.000" },
  { jenis: "Perbaikan kamera", tarif: "Rp150.000 – Rp800.000" },
  { jenis: "Perbaikan jaringan", tarif: "Rp200.000 – Rp800.000" },
  { jenis: "Perbaikan Wi-Fi", tarif: "Rp200.000 – Rp700.000" },
  { jenis: "Perbaikan Bluetooth", tarif: "Rp200.000 – Rp700.000" },
  { jenis: "Perbaikan IC charger", tarif: "Rp250.000 – Rp800.000" },
  { jenis: "Perbaikan motherboard", tarif: "Rp500.000 – Rp2.500.000" },
  { jenis: "Flash ulang sistem operasi", tarif: "Rp50.000 – Rp150.000" },
  { jenis: "Reset akun", tarif: "Rp100.000 – Rp300.000" },
  { jenis: "Update software", tarif: "Rp50.000 – Rp150.000" },
  { jenis: "Instal ulang software", tarif: "Rp50.000 – Rp150.000" },
  { jenis: "Perbaikan akibat terkena air", tarif: "Rp250.000 – Rp1.500.000" },
  { jenis: "Pembersihan perangkat", tarif: "Rp50.000 – Rp150.000" },
  { jenis: "Penggantian back cover", tarif: "Rp100.000 – Rp500.000" },
  { jenis: "Penggantian kaca kamera", tarif: "Rp100.000 – Rp300.000" },
  { jenis: "Pemulihan data", tarif: "Rp300.000 – Rp1.500.000" },
];

const servisLaptop = [
  { jenis: "Ganti layar", tarif: "Rp600.000 – Rp3.000.000" },
  { jenis: "Ganti keyboard", tarif: "Rp200.000 – Rp800.000" },
  { jenis: "Ganti touchpad", tarif: "Rp250.000 – Rp900.000" },
  { jenis: "Ganti baterai", tarif: "Rp300.000 – Rp1.500.000" },
  { jenis: "Ganti engsel", tarif: "Rp250.000 – Rp700.000" },
  { jenis: "Ganti charger", tarif: "Rp200.000 – Rp700.000" },
  { jenis: "Ganti DC jack", tarif: "Rp200.000 – Rp500.000" },
  { jenis: "Upgrade RAM", tarif: "Rp250.000 – Rp2.000.000" },
  { jenis: "Upgrade SSD", tarif: "Rp400.000 – Rp2.500.000" },
  { jenis: "Ganti hard disk", tarif: "Rp500.000 – Rp2.000.000" },
  { jenis: "Ganti SSD", tarif: "Rp400.000 – Rp2.500.000" },
  { jenis: "Instal ulang sistem operasi", tarif: "Rp100.000 – Rp300.000" },
  { jenis: "Instal driver", tarif: "Rp50.000 – Rp150.000" },
  { jenis: "Instal aplikasi", tarif: "Rp50.000 – Rp200.000" },
  { jenis: "Pembersihan virus", tarif: "Rp100.000 – Rp300.000" },
  { jenis: "Backup data", tarif: "Rp100.000 – Rp500.000" },
  { jenis: "Pemulihan data", tarif: "Rp500.000 – Rp3.000.000" },
  { jenis: "Perbaikan motherboard", tarif: "Rp800.000 – Rp4.000.000" },
  { jenis: "Perbaikan port USB", tarif: "Rp200.000 – Rp600.000" },
  { jenis: "Perbaikan port HDMI", tarif: "Rp250.000 – Rp700.000" },
  { jenis: "Perbaikan port LAN", tarif: "Rp200.000 – Rp500.000" },
  { jenis: "Perbaikan kipas", tarif: "Rp150.000 – Rp500.000" },
  { jenis: "Pembersihan debu", tarif: "Rp50.000 – Rp150.000" },
  { jenis: "Penggantian thermal paste", tarif: "Rp100.000 – Rp300.000" },
  { jenis: "Perbaikan laptop mati total", tarif: "Rp500.000 – Rp3.000.000" },
  { jenis: "Perbaikan akibat terkena cairan", tarif: "Rp500.000 – Rp3.000.000" },
];

function PesanTeknisi() {
  const [teknisis, setTeknisis] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(null);
  const [kategori, setKategori] = useState("");
  const [jenisServis, setJenisServis] = useState("");
  const [form, setForm] = useState({ deskripsi: "", total_biaya: "", tanggal_pemesanan: "" });
  const [msg, setMsg] = useState("");

  const daftarServis = kategori === "hp" ? servisHP : kategori === "laptop" ? servisLaptop : [];

  useEffect(() => {
    api.get("/pelanggan/teknisi", { params: { search } }).then((res) => {
      setTeknisis(res.data.data.data || []);
    });
  }, [search]);

  const resetForm = () => {
    setKategori("");
    setJenisServis("");
    setForm({ deskripsi: "", total_biaya: "", tanggal_pemesanan: "" });
  };

  const handlePilihServis = (servis) => {
    setJenisServis(servis.jenis);
    setForm((prev) => ({
      ...prev,
      deskripsi: `${kategori === "hp" ? "HP" : "Laptop"} - ${servis.jenis}`,
      total_biaya: parseInt(servis.tarif.replace(/[^\d–-]/g, "").split("–")[0]) || "",
    }));
  };

  const handlePesan = async (teknisiId) => {
    setMsg("");
    try {
      await api.post("/pelanggan/pesanan", { teknisi_id: teknisiId, deskripsi: form.deskripsi, total_biaya: form.total_biaya, tanggal_pemesanan: form.tanggal_pemesanan });
      setMsg("Pesanan berhasil dibuat!");
      setShowForm(null);
      resetForm();
    } catch (err) { setMsg(err.response?.data?.message || "Gagal"); }
  };

  return (
    <div>
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: "#111827" }}>Daftar Teknisi</h3>
      <input type="text" placeholder="Cari teknisi..." value={search} onChange={(e) => setSearch(e.target.value)} style={inputStyle} />
      {msg && <div style={msg.includes("berhasil") ? successStyle : errorStyle}>{msg}</div>}
      {teknisis.length === 0 ? <p style={{ color: "#6B7280", fontSize: 14 }}>Tidak ada teknisi.</p> : (
        teknisis.map((t) => (
          <div key={t.id} style={listCard}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <strong style={{ color: "#111827" }}>{t.nama}</strong>
                <span style={badgeStyle}>{t.spesialisasi}</span>
                <p style={{ fontSize: 13, color: "#6B7280", marginTop: 4 }}>{t.ulasans_count || 0} ulasan</p>
              </div>
              {showForm === t.id ? (
                <button onClick={() => { setShowForm(null); resetForm(); }} style={secondaryBtn}>Batal</button>
              ) : (
                <button onClick={() => { setShowForm(t.id); resetForm(); }} style={primaryBtn}>Pesan</button>
              )}
            </div>
            {showForm === t.id && (
              <div style={{ marginTop: 12 }}>
                <select style={miniInput} value={kategori} onChange={(e) => { setKategori(e.target.value); setJenisServis(""); setForm({ deskripsi: "", total_biaya: "", tanggal_pemesanan: "" }); }}>
                  <option value="">Pilih kategori perangkat</option>
                  <option value="hp">HP (Handphone)</option>
                  <option value="laptop">Laptop</option>
                </select>

                {kategori && (
                  <div style={{ marginTop: 8, maxHeight: 200, overflowY: "auto", border: "1px solid #E5E7EB", borderRadius: 8, padding: 8 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>
                      {kategori === "hp" ? "Servis HP" : "Servis Laptop"}
                    </p>
                    {daftarServis.map((s, i) => (
                      <div
                        key={i}
                        onClick={() => handlePilihServis(s)}
                        style={{
                          padding: "8px 10px",
                          borderRadius: 6,
                          cursor: "pointer",
                          background: jenisServis === s.jenis ? "#FEF9C3" : "transparent",
                          borderBottom: i < daftarServis.length - 1 ? "1px solid #F3F4F6" : "none",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <span style={{ fontSize: 13, color: "#111827" }}>{s.jenis}</span>
                        <span style={{ fontSize: 12, color: "#111827", fontWeight: 500 }}>{s.tarif}</span>
                      </div>
                    ))}
                  </div>
                )}

                {jenisServis && (
                  <div style={{ marginTop: 10, padding: "10px 12px", background: "#FEF9C3", borderRadius: 8, border: "1px solid #FDE68A" }}>
                    <p style={{ fontSize: 13, color: "#854D0E", fontWeight: 500 }}>Deskripsi: {form.deskripsi}</p>
                    <p style={{ fontSize: 13, color: "#854D0E", fontWeight: 500, marginTop: 2 }}>Estimasi biaya: Rp {parseInt(form.total_biaya || 0).toLocaleString()}</p>
                  </div>
                )}

                <input type="date" value={form.tanggal_pemesanan} onChange={(e) => setForm({ ...form, tanggal_pemesanan: e.target.value })} style={miniInput} />
                <button onClick={() => handlePesan(t.id)} style={primaryBtn}>Konfirmasi Pesan</button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

function PesananSaya() {
  const [list, setList] = useState([]);

  useEffect(() => { api.get("/pelanggan/pesanan-saya").then((res) => setList(res.data.data.data || [])); }, []);

  const handleBayar = async (pesananId) => {
    try {
      const res = await api.post("/pelanggan/bayar", { pesanan_id: pesananId, metode_pembayaran: "Transfer Bank" });
      alert("Pembayaran berhasil! Nota: " + res.data.data.pembayaran.nota.nomor_nota);
      const refresh = await api.get("/pelanggan/pesanan-saya");
      setList(refresh.data.data.data || []);
    } catch (err) { alert(err.response?.data?.message || "Gagal"); }
  };

  const handleBatal = async (id) => {
    if (!window.confirm("Yakin batalkan pesanan ini?")) return;
    try {
      await api.post(`/pelanggan/pesanan/${id}/batal`);
      const refresh = await api.get("/pelanggan/pesanan-saya");
      setList(refresh.data.data.data || []);
    } catch (err) { alert(err.response?.data?.message || "Gagal"); }
  };

  return (
    <div>
      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: "#111827" }}>Pesanan Saya</h3>
      {list.length === 0 ? <p style={{ color: "#6B7280", fontSize: 14 }}>Belum ada pesanan.</p> : (
        list.map((p) => (
          <div key={p.id} style={listCard}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <strong style={{ color: "#111827" }}>{p.teknisi?.nama}</strong>
                <span style={badgeStyle}>{p.teknisi?.spesialisasi}</span>
              </div>
              <span style={statusBadge(p.status)}>{p.status}</span>
            </div>
            <p style={{ fontSize: 13, color: "#6B7280", marginTop: 8 }}>{p.deskripsi}</p>
            <p style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginTop: 4 }}>Rp {parseInt(p.total_biaya).toLocaleString()}</p>
            <p style={{ fontSize: 12, color: "#9CA3AF" }}>{p.tanggal_pemesanan}</p>
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              {!p.pembayaran && p.status !== "dibatalkan" && (
                <button onClick={() => handleBayar(p.id)} style={primaryBtn}>Bayar</button>
              )}
              {p.status !== "selesai" && p.status !== "dibatalkan" && (
                <button onClick={() => handleBatal(p.id)} style={{ ...secondaryBtn, color: "#DC2626" }}>Batalkan</button>
              )}
              {p.pembayaran?.nota && <span style={{ fontSize: 12, color: "#854D0E", alignSelf: "center" }}>Nota: {p.pembayaran.nota.nomor_nota}</span>}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

function UlasanSaya() {
  const [list, setList] = useState([]);
  const [pesananList, setPesananList] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ pesanan_id: "", rating: 5, komentar: "", tanggal_servis: "" });
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState("");

  const load = async () => {
    const [uRes, pRes] = await Promise.all([
      api.get("/pelanggan/ulasan-saya"),
      api.get("/pelanggan/pesanan-saya"),
    ]);
    setList(uRes.data.data.data || []);
    setPesananList((pRes.data.data.data || []).filter((p) => p.status === "selesai"));
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      if (editingId) {
        await api.put(`/pelanggan/ulasan/${editingId}`, { rating: form.rating, komentar: form.komentar, tanggal_servis: form.tanggal_servis });
        setMsg("Ulasan diperbarui!");
      } else {
        await api.post("/pelanggan/ulasan", form);
        setMsg("Ulasan berhasil ditambahkan!");
      }
      setShowForm(false);
      setEditingId(null);
      setForm({ pesanan_id: "", rating: 5, komentar: "", tanggal_servis: "" });
      load();
    } catch (err) { setMsg(err.response?.data?.message || "Gagal"); }
  };

  const handleEdit = (u) => {
    setEditingId(u.id);
    setForm({ pesanan_id: u.pesanan_id, rating: u.rating, komentar: u.komentar, tanggal_servis: u.tanggal_servis || "" });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Hapus ulasan ini?")) return;
    try {
      await api.delete(`/pelanggan/ulasan/${id}`);
      load();
    } catch (err) { alert("Gagal"); }
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, color: "#111827", margin: 0 }}>Ulasan Saya</h3>
        {pesananList.length > 0 && (
          <button onClick={() => { setShowForm(!showForm); setEditingId(null); setForm({ pesanan_id: "", rating: 5, komentar: "", tanggal_servis: "" }); }} style={primaryBtn}>
            {showForm ? "Tutup" : "Tambah Ulasan"}
          </button>
        )}
      </div>
      {msg && <div style={msg.includes("berhasil") || msg.includes("diperbarui") ? successStyle : errorStyle}>{msg}</div>}
      {showForm && (
        <form onSubmit={handleSubmit} style={{ background: "#F9FAFB", padding: 16, borderRadius: 10, marginBottom: 16 }}>
          {!editingId && (
            <select style={miniInput} value={form.pesanan_id} onChange={(e) => setForm({ ...form, pesanan_id: e.target.value })} required>
              <option value="">Pilih Pesanan</option>
              {pesananList.map((p) => <option key={p.id} value={p.id}>{p.teknisi?.nama} - {p.tanggal_pemesanan}</option>)}
            </select>
          )}
          <select style={miniInput} value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })}>
            {[1, 2, 3, 4, 5].map((r) => <option key={r} value={r}>{"★".repeat(r)}{"☆".repeat(5 - r)}</option>)}
          </select>
          <textarea placeholder="Komentar" style={{ ...miniInput, minHeight: 60 }} value={form.komentar} onChange={(e) => setForm({ ...form, komentar: e.target.value })} required />
          <input type="date" style={miniInput} value={form.tanggal_servis} onChange={(e) => setForm({ ...form, tanggal_servis: e.target.value })} />
          <button type="submit" style={primaryBtn}>{editingId ? "Simpan Perubahan" : "Kirim Ulasan"}</button>
        </form>
      )}
      {list.length === 0 ? <p style={{ color: "#6B7280", fontSize: 14 }}>Belum ada ulasan.</p> : (
        list.map((u) => (
          <div key={u.id} style={listCard}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <strong style={{ color: "#111827" }}>{u.teknisi?.nama}</strong>
              <span style={{ color: "#FACC15" }}>{"★".repeat(u.rating)}{"☆".repeat(5 - u.rating)}</span>
            </div>
            <p style={{ color: "#374151", fontSize: 14, marginTop: 6 }}>{u.komentar}</p>
            <div style={{ marginTop: 8 }}>
              <button onClick={() => handleEdit(u)} style={editBtnStyle}>Edit</button>
              <button onClick={() => handleDelete(u.id)} style={deleteBtnStyle}>Hapus</button>
            </div>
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
const badgeStyle = { display: "inline-block", padding: "2px 10px", borderRadius: 20, background: "#FEF9C3", color: "#854D0E", fontSize: 12, fontWeight: 500, marginLeft: 8 };
const inputStyle = { padding: "10px 14px", border: "1px solid #D1D5DB", borderRadius: 10, fontSize: 14, width: "100%", maxWidth: 360, marginBottom: 16, outline: "none", boxSizing: "border-box" };
const miniInput = { padding: "9px 12px", border: "1px solid #D1D5DB", borderRadius: 8, fontSize: 13, outline: "none", width: "100%", boxSizing: "border-box", marginBottom: 8 };
const primaryBtn = { padding: "8px 16px", background: "#FACC15", color: "#111827", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 500 };
const secondaryBtn = { padding: "8px 16px", background: "#F3F4F6", color: "#6B7280", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 500 };
const editBtnStyle = { marginRight: 6, border: "none", background: "#FEF9C3", color: "#854D0E", cursor: "pointer", fontSize: 13, fontWeight: 500, padding: "4px 12px", borderRadius: 6 };
const deleteBtnStyle = { border: "none", background: "#FEF2F2", color: "#DC2626", cursor: "pointer", fontSize: 13, fontWeight: 500, padding: "4px 12px", borderRadius: 6 };
const statusBadge = (status) => ({ display: "inline-block", padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600, background: status === "selesai" ? "#D1FAE5" : status === "diproses" ? "#FEF9C3" : status === "dibatalkan" ? "#FEE2E2" : "#FEF9C3", color: status === "selesai" ? "#065F46" : status === "diproses" ? "#854D0E" : status === "dibatalkan" ? "#991B1B" : "#854D0E" });
const successStyle = { background: "#FEF9C3", color: "#854D0E", padding: "10px 14px", borderRadius: 8, marginBottom: 16, fontSize: 14, border: "1px solid #FDE68A" };
const errorStyle = { background: "#FEF2F2", color: "#DC2626", padding: "10px 14px", borderRadius: 8, marginBottom: 16, fontSize: 14, border: "1px solid #FECACA" };
