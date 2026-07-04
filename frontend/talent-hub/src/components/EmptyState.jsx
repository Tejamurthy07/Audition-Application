export default function EmptyState({
  title = "No Data Found",
  description = "Nothing available right now.",
}) {
  return (
    <div className="bg-white rounded-xl shadow p-10 text-center">
      <h2 className="text-xl font-semibold text-slate-700">
        {title}
      </h2>

      <p className="text-slate-500 mt-2">
        {description}
      </p>
    </div>
  );
}