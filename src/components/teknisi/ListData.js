export default function ListData({ teknisiList, onEdit, onDelete, onSelect }) {
  if (!teknisiList || teknisiList.length === 0) {
    return (
      <p style={{ color: "#6B7280", fontSize: 14, textAlign: "center", padding: 24 }}>
        Belum ada data teknisi.
      </p>
    );
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={thStyle}>Nama</th>
            <th style={thStyle}>Spesialisasi</th>
            <th style={thStyle}>No. Telepon</th>
            <th style={thStyle}>Ulasan</th>
            <th style={thStyle}>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {teknisiList.map((teknisi) => (
            <tr key={teknisi.id} style={trHover}>
              <td style={tdStyle}>
                <button
                  onClick={() => onSelect(teknisi)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#FACC15",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: 14,
                    padding: 0,
                  }}
                >
                  {teknisi.nama}
                </button>
              </td>
              <td style={tdStyle}>
                <span style={badgeStyle}>{teknisi.spesialisasi}</span>
              </td>
              <td style={{ ...tdStyle, color: "#6B7280" }}>{teknisi.no_telepon || "-"}</td>
              <td style={tdStyle}>
                <span style={{ fontWeight: 600, color: "#111827" }}>{teknisi.ulasans_count ?? 0}</span>
              </td>
              <td style={tdStyle}>
                <button onClick={() => onEdit(teknisi)} style={editBtnStyle}>Edit</button>
                <button onClick={() => onDelete(teknisi.id)} style={deleteBtnStyle}>Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const thStyle = {
  textAlign: "left",
  borderBottom: "2px solid #E5E7EB",
  padding: "10px 8px",
  fontSize: 13,
  fontWeight: 600,
  color: "#6B7280",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
};

const tdStyle = {
  borderBottom: "1px solid #F3F4F6",
  padding: "12px 8px",
  fontSize: 14,
  color: "#111827",
};

const trHover = {
  transition: "background 0.15s",
};

const badgeStyle = {
  display: "inline-block",
  padding: "2px 10px",
  borderRadius: "20px",
  background: "#FEF9C3",
  color: "#854D0E",
  fontSize: 12,
  fontWeight: 500,
};

const editBtnStyle = {
  marginRight: 8,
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
