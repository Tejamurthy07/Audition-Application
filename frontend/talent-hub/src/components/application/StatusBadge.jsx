import React from "react";

const statusStyles = {
  APPLIED: "bg-blue-100 text-blue-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  SHORTLISTED: "bg-purple-100 text-purple-700",
  APPROVED: "bg-green-100 text-green-700",
  REJECTED: "bg-red-100 text-red-700",
};

const formatStatus = (status) => {
  if (!status) return "UNKNOWN";
  return status
    .toLowerCase()
    .replace("_", " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());
};

export default function StatusBadge({ status }) {
  const style =
    statusStyles[status] || "bg-gray-100 text-gray-700";

  return (
    <span
      title={status}
      aria-label={`Status: ${status || "unknown"}`}
      className={`
        px-3 py-1 rounded-full text-xs font-semibold
        inline-flex items-center gap-1
        ${style}
      `}
    >
      {formatStatus(status)}
    </span>
  );
}