import { Link } from "react-router-dom";

export default function AuditionCard({ audition }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition duration-300 flex flex-col justify-between">

      {/* HEADER */}
      <div className="flex justify-between items-start gap-3">

        <h2 className="text-lg font-bold text-slate-800">
          {audition.title || "Untitled Audition"}
        </h2>

        <span
          className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap
            ${
              audition.status === "OPEN"
                ? "bg-green-100 text-green-700"
                : audition.status === "CLOSED"
                ? "bg-red-100 text-red-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
        >
          {audition.status || "UNKNOWN"}
        </span>

      </div>

      {/* DESCRIPTION */}
      <p className="text-slate-600 mt-3 line-clamp-3">
        {audition.description || "No description available"}
      </p>

      {/* DETAILS */}
      <div className="mt-4 space-y-2 text-sm text-slate-500">

        <p>📍 {audition.location || "N/A"}</p>

        <p>🎬 {audition.auditionType || "N/A"}</p>

        <p>👤 {audition.organizerName || "Admin"}</p>

        <p>
          📅{" "}
          {audition.auditionDate
            ? new Date(audition.auditionDate).toLocaleDateString()
            : "N/A"}
        </p>

      </div>

      {/* FOOTER */}
      <div className="mt-5 flex justify-between items-center">

        <span className="text-xs text-slate-400">
          Applications:{" "}
          {audition.currentApplications ?? 0}
          /
          {audition.maxParticipants ?? 0}
        </span>

        <Link
          to={`/auditions/${audition.id}`}
          className="bg-blue-600 hover:bg-blue-700 transition text-white px-4 py-2 rounded-lg text-sm font-medium"
        >
          View Details
        </Link>

      </div>

    </div>
  );
}