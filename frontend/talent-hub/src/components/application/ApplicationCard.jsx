import StatusBadge from "./StatusBadge";

export default function ApplicationCard({
  application,
  showActions = false,
  onStatusChange,
  loading = false,
}) {
  if (!application) return null;

  const handleAction = (status) => {
    if (!onStatusChange) return;

    const confirmAction = window.confirm(
      `Are you sure you want to mark this application as ${status}?`
    );

    if (confirmAction) {
      onStatusChange(application.id, status);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-5 border hover:shadow-xl transition">

      {/* HEADER */}
      <div className="flex justify-between items-start gap-4">

        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            Application #{application.id}
          </h2>

          <p className="text-gray-500 mt-1 text-sm">
            Audition ID: {application.auditionId ?? "N/A"}
          </p>

          <p className="text-gray-500 text-sm">
            User ID: {application.userId ?? "N/A"}
          </p>
        </div>

        <StatusBadge status={application.status} />

      </div>

      {/* COVER LETTER */}
      {application.coverLetter && (
        <div className="mt-4">
          <h3 className="font-medium text-slate-700 mb-2">
            Cover Letter
          </h3>

          <p className="text-gray-600 whitespace-pre-line text-sm leading-relaxed">
            {application.coverLetter}
          </p>
        </div>
      )}

      {/* ACTIONS */}
      {showActions && (
        <div className="mt-5 flex flex-wrap gap-3">

          <button
            disabled={loading}
            onClick={() => handleAction("SHORTLISTED")}
            className="px-4 py-2 rounded-lg bg-purple-600 text-white text-sm hover:bg-purple-700 disabled:opacity-50"
          >
            Shortlist
          </button>

          <button
            disabled={loading}
            onClick={() => handleAction("APPROVED")}
            className="px-4 py-2 rounded-lg bg-green-600 text-white text-sm hover:bg-green-700 disabled:opacity-50"
          >
            Approve
          </button>

          <button
            disabled={loading}
            onClick={() => handleAction("REJECTED")}
            className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm hover:bg-red-700 disabled:opacity-50"
          >
            Reject
          </button>

        </div>
      )}

    </div>
  );
}