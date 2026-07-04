import { useState } from "react";

export default function AuditionFilters({
  keyword,
  setKeyword,
  status,
  setStatus,
  type,
  setType,
}) {
  const [localKeyword, setLocalKeyword] = useState(keyword);

  // simple debounce without extra library
  const handleSearchChange = (value) => {
    setLocalKeyword(value);

    setTimeout(() => {
      setKeyword(value);
    }, 400);
  };

  const clearFilters = () => {
    setKeyword("");
    setStatus("");
    setType("");
    setLocalKeyword("");
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 mb-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">

        <h2 className="text-lg font-semibold text-slate-800">
          Filter Auditions
        </h2>

        <button
          onClick={clearFilters}
          className="text-sm text-red-500 hover:underline"
        >
          Clear All
        </button>

      </div>

      {/* FILTER GRID */}
      <div className="grid md:grid-cols-3 gap-4">

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search auditions..."
          value={localKeyword}
          onChange={(e) =>
            handleSearchChange(e.target.value)
          }
          className="border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />

        {/* STATUS */}
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="">All Status</option>
          <option value="OPEN">OPEN</option>
          <option value="CLOSED">CLOSED</option>
          <option value="CANCELLED">CANCELLED</option>
        </select>

        {/* TYPE */}
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="">All Types</option>
          <option value="THEATRICAL_FILM">THEATRICAL FILM</option>
          <option value="WEB_SERIES">WEB SERIES</option>
          <option value="ADVERTISEMENT">ADVERTISEMENT</option>
          <option value="SHORT_FILM">SHORT FILM</option>
          <option value="REALITY_SHOW">REALITY SHOW</option>
          <option value="THEATER_PLAY">THEATER PLAY</option>
        </select>

      </div>
    </div>
  );
}