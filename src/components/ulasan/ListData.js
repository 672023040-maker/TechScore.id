export default function ListData({ ulasanList, onEdit, onDelete }) {
  if (!ulasanList || ulasanList.length === 0) {
    return (
      <p style={{ color: "#6B7280", fontSize: 14, textAlign: "center", padding: 24 }}>
        Belum ada ulasan.
      </p>
    );
  }

  return (
    <div>
      {ulasanList.map((ulasan) => (
        <div key={ulasan.id} style={cardStyle}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <strong style={{ fontSize: 15, color: "#111827" }}>{ulasan.nama_pengulas}</strong>
              <span style={{ marginLeft: 10, fontSize: 13, color: "#6B7280" }}>
                {ulasan.teknisi?.nama || "-"} ({ulasan.teknisi?.spesialisasi || "-"})
              </span>
            </div>
            <span style={{ color: "#FACC15", fontSize: 16, letterSpacing: 2 }}>
              {"★".repeat(ulasan.rating)}{"☆".repeat(5 - ulasan.rating)}
            </span>
          </div>
          <p style={{ margin: "10px 0", color: "#374151", fontSize: 14, lineHeight: 1.5 }}>
            {ulasan.komentar}
          </p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            {ulasan.tanggal_servis && (
              <span style={{ fontSize: 12, color: "#9CA3AF" }}>
                Tanggal servis: {ulasan.tanggal_servis}
              </span>
            )}
            <div style={{ marginLeft: "auto" }}>
              <button onClick={() => onEdit(ulasan)} style={editBtnStyle}>Edit</button>
              <button onClick={() => onDelete(ulasan.id)} style={deleteBtnStyle}>Hapus</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const cardStyle = {
  background: "#FFFFFF",
  border: "1px solid #E5E7EB",
  borderRadius: "12px",
  padding: "16px",
  marginBottom: 12,
  boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
};

const editBtnStyle = {
  marginRight: 6,
  border: "none",
  background: "#FEF9C3",
  color: "#854D0E",
  cursor: "pointer",
  fontSize: 13,
  fontWeight: 500,
  padding: "4px 12px",
  borderRadius: "6px",
};

const deleteBtnStyle = {
  border: "none",
  background: "#FEF2F2",
  color: "#DC2626",
  cursor: "pointer",
  fontSize: 13,
  fontWeight: 500,
  padding: "4px 12px",
  borderRadius: "6px",
};
