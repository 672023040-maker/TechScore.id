import { useState } from "react";

export default function SearchBar({ onSearch, placeholder = "Cari..." }) {
  const [keyword, setKeyword] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setKeyword(value);
    onSearch(value);
  };

  return (
    <input
      type="text"
      value={keyword}
      onChange={handleChange}
      placeholder={placeholder}
      style={{
        padding: "10px 14px",
        width: "100%",
        maxWidth: "360px",
        border: "1px solid #D1D5DB",
        borderRadius: "10px",
        fontSize: 14,
        color: "#111827",
        outline: "none",
        marginBottom: 16,
        boxSizing: "border-box",
        transition: "border 0.2s",
      }}
    />
  );
}
