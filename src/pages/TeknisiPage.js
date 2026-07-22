import { useEffect, useState, useCallback } from "react";
import api from "../api/axios";
import ListData from "../components/teknisi/ListData";
import FormData from "../components/teknisi/FormData";
import SearchBar from "../components/SearchBar";

export default function TeknisiPage({ onSelectTeknisi }) {
  const [teknisiList, setTeknisiList] = useState([]);
  const [editingTeknisi, setEditingTeknisi] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTeknisi = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/teknisi", { params: { search } });
      setTeknisiList(res.data.data.data); // data.data karena dibungkus paginate()
    } catch (err) {
      console.error("Gagal memuat data teknisi:", err);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    fetchTeknisi();
  }, [fetchTeknisi]);

  const handleSubmit = async (form, id) => {
    if (id) {
      await api.put(`/teknisi/${id}`, form);
    } else {
      await api.post("/teknisi", form);
    }
    setEditingTeknisi(null);
    fetchTeknisi();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus teknisi ini? Ulasan terkait akan ikut terhapus.")) return;
    await api.delete(`/teknisi/${id}`);
    fetchTeknisi();
  };

  return (
    <div>
      <h2>Data Teknisi</h2>
      <SearchBar onSearch={setSearch} placeholder="Cari nama atau spesialisasi..." />
      <FormData
        editingTeknisi={editingTeknisi}
        onSubmit={handleSubmit}
        onCancel={() => setEditingTeknisi(null)}
      />
      {loading ? (
        <p>Memuat data...</p>
      ) : (
        <ListData
          teknisiList={teknisiList}
          onEdit={setEditingTeknisi}
          onDelete={handleDelete}
          onSelect={onSelectTeknisi}
        />
      )}
    </div>
  );
}
