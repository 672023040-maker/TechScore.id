import { useEffect, useState } from "react";

const emptyForm = {
  nama: "",
  spesialisasi: "",
  no_telepon: "",
  alamat: "",
};

export default function FormData({ editingTeknisi, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingTeknisi) {
      setForm({
        nama: editingTeknisi.nama || "",
        spesialisasi: editingTeknisi.spesialisasi || "",
        no_telepon: editingTeknisi.no_telepon || "",
        alamat: editingTeknisi.alamat || "",
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [editingTeknisi]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onSubmit(form, editingTeknisi?.id);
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
        {editingTeknisi ? "Edit Teknisi" : "Tambah Teknisi Baru"}
      </h3>

      <div style={fieldWrap}>
        <label style={labelStyle}>Nama Teknisi</label>
        <input name="nama" value={form.nama} onChange={handleChange} style={inputStyle} />
        {errors.nama && <p style={errStyle}>{errors.nama[0]}</p>}
      </div>

      <div style={fieldWrap}>
        <label style={labelStyle}>Spesialisasi</label>
        <input name="spesialisasi" value={form.spesialisasi} onChange={handleChange} style={inputStyle} />
        {errors.spesialisasi && <p style={errStyle}>{errors.spesialisasi[0]}</p>}
      </div>

      <div style={{ ...fieldWrap, display: "flex", gap: 16, flexDirection: "row" }}>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>No. Telepon</label>
          <input name="no_telepon" value={form.no_telepon} onChange={handleChange} style={inputStyle} />
        </div>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>Alamat</label>
          <input name="alamat" value={form.alamat} onChange={handleChange} style={inputStyle} />
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <button type="submit" style={submitBtn}>
          {editingTeknisi ? "Simpan Perubahan" : "Tambah Teknisi"}
        </button>
        {editingTeknisi && (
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
