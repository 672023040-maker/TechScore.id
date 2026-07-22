import { useEffect, useState } from "react";

const emptyForm = {
  teknisi_id: "",
  nama_pengulas: "",
  rating: 5,
  komentar: "",
  tanggal_servis: "",
};

export default function FormData({ editingUlasan, teknisiOptions, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingUlasan) {
      setForm({
        teknisi_id: editingUlasan.teknisi_id || "",
        nama_pengulas: editingUlasan.nama_pengulas || "",
        rating: editingUlasan.rating || 5,
        komentar: editingUlasan.komentar || "",
        tanggal_servis: editingUlasan.tanggal_servis || "",
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [editingUlasan]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onSubmit(form, editingUlasan?.id);
      setForm(emptyForm);
      setErrors({});
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {});
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 24, padding: "20px 0", borderTop: "1px solid #F3F4F6" }}>
      <h3 style={{ fontSize: 15, fontWeight: 600, color: "#111827", marginBottom: 16 }}>
        {editingUlasan ? "Edit Ulasan" : "Tambah Ulasan Baru"}
      </h3>

      <div style={fieldWrap}>
        <label style={labelStyle}>Teknisi</label>
        <select name="teknisi_id" value={form.teknisi_id} onChange={handleChange} style={inputStyle}>
          <option value="">-- Pilih Teknisi --</option>
          {teknisiOptions.map((t) => (
            <option key={t.id} value={t.id}>
              {t.nama} ({t.spesialisasi})
            </option>
          ))}
        </select>
        {errors.teknisi_id && <p style={errStyle}>{errors.teknisi_id[0]}</p>}
      </div>

      <div style={{ ...fieldWrap, display: "flex", gap: 16, flexDirection: "row" }}>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>Nama Pengulas</label>
          <input name="nama_pengulas" value={form.nama_pengulas} onChange={handleChange} style={inputStyle} />
          {errors.nama_pengulas && <p style={errStyle}>{errors.nama_pengulas[0]}</p>}
        </div>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>Rating</label>
          <select name="rating" value={form.rating} onChange={handleChange} style={inputStyle}>
            {[1, 2, 3, 4, 5].map((r) => (
              <option key={r} value={r}>{"★".repeat(r)}{"☆".repeat(5 - r)}</option>
            ))}
          </select>
        </div>
      </div>

      <div style={fieldWrap}>
        <label style={labelStyle}>Komentar</label>
        <textarea name="komentar" value={form.komentar} onChange={handleChange} style={{ ...inputStyle, minHeight: 80, resize: "vertical" }} />
        {errors.komentar && <p style={errStyle}>{errors.komentar[0]}</p>}
      </div>

      <div style={fieldWrap}>
        <label style={labelStyle}>Tanggal Servis</label>
        <input type="date" name="tanggal_servis" value={form.tanggal_servis} onChange={handleChange} style={inputStyle} />
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <button type="submit" style={submitBtn}>
          {editingUlasan ? "Simpan Perubahan" : "Tambah Ulasan"}
        </button>
        {editingUlasan && (
          <button type="button" onClick={onCancel} style={cancelBtn}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

const fieldWrap = { marginBottom: 12, display: "flex", flexDirection: "column", gap: 4 };
const labelStyle = { fontWeight: 600, fontSize: 13, color: "#374151" };
const inputStyle = { padding: "10px 12px", border: "1px solid #D1D5DB", borderRadius: "8px", fontSize: 14, color: "#111827", outline: "none", boxSizing: "border-box", width: "100%" };
const errStyle = { color: "#DC2626", fontSize: 12, margin: 0 };
const submitBtn = { padding: "10px 20px", background: "#FACC15", color: "#111827", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: 14, fontWeight: 600 };
const cancelBtn = { padding: "10px 20px", background: "#F3F4F6", color: "#6B7280", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: 14, fontWeight: 500 };
