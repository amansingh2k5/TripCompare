import { useState } from "react";

const BACKEND_URL =
  "https://obscure-goggles-69p6rjq5j94r259px-5000.app.github.dev"; 
// 👆 replace with YOUR exact 5000 port URL

function SearchForm({ onSearch }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!from || !to) {
      alert("Please enter both From and To cities");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `${BACKEND_URL}/api/search?from=${from}&to=${to}&date=${date}`
      );

      if (!res.ok) {
        throw new Error("Failed to fetch data from backend");
      }

      const data = await res.json();

      // ✅ send real backend data to App.jsx
      onSearch(data);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSearch} className="flex gap-2 mb-6">
      <input
        type="text"
        placeholder="From"
        value={from}
        onChange={(e) => setFrom(e.target.value)}
        className="border p-2"
      />
      <input
        type="text"
        placeholder="To"
        value={to}
        onChange={(e) => setTo(e.target.value)}
        className="border p-2"
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border p-2"
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-black text-white px-4"
      >
        {loading ? "Searching..." : "Search"}
      </button>
    </form>
  );
}

export default SearchForm;
