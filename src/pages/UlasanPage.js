import { useEffect, useState, useCallback } from "react";
import api from "../api/axios";
import ListData from "../components/ulasan/ListData";
import FormData from "../components/ulasan/FormData";
import SearchBar from "../components/SearchBar";

export default function UlasanPage({ selectedTeknisi }) {
  const [ulasanList, setUlasanList] = useState([]);
  const [teknisiOptions, setTeknisiOptions] = useState([]);
  const [editingUlasan, setEditingUlasan] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // Ambil daftar teknisi untuk dropdown pada form ulasan
  useEffect(() => {
    api.get("/teknisi", { params: { search: "" } }).then((res) => {
      setTeknisiOptions(res.data.data.data);
    });
  }, []);

  const fetchUlasan = useCallback(async () => {
    setLoading(true);
    try {
      const params = { search };
      if (selectedTeknisi) params.teknisi_id = selectedTeknisi.id;

      const res = await api.get("/ulasan", { params });
      setUlasanList(res.data.data.data);
    } catch (err) {
      console.error("Gagal memuat data ulasan:", err);
    } finally {
      setLoading(false);
    }
  }, [search, selectedTeknisi]);

  useEffect(() => {
    fetchUlasan();
  }, [fetchUlasan]);

  const handleSubmit = async (form, id) => {
    if (id) {
      await api.put(`/ulasan/${id}`, form);
    } else {
      await api.post("/ulasan", form);
    }
    setEditingUlasan(null);
    fetchUlasan();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus ulasan ini?")) return;
    await api.delete(`/ulasan/${id}`);
    fetchUlasan();
  };

  return (
    <div>
      <h2>
        {selectedTeknisi ? `Ulasan untuk ${selectedTeknisi.nama}` : "Semua Ulasan"}
      </h2>
      <SearchBar onSearch={setSearch} placeholder="Cari nama pengulas atau komentar..." />
      <FormData
        editingUlasan={editingUlasan}
        teknisiOptions={teknisiOptions}
        onSubmit={handleSubmit}
        onCancel={() => setEditingUlasan(null)}
      />
      {loading ? (
        <p>Memuat data...</p>
      ) : (
        <ListData ulasanList={ulasanList} onEdit={setEditingUlasan} onDelete={handleDelete} />
      )}
    </div>
  );
}
