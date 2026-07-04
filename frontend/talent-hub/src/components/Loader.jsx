export default function Loader({
  text = "Loading...",
}) {
  return (
    <div className="flex items-center justify-center py-10">
      <div className="flex flex-col items-center gap-3">
        <div
          className="
          h-10
          w-10
          animate-spin
          rounded-full
          border-4
          border-slate-300
          border-t-blue-600
        "
        />

        <p className="text-slate-600">
          {text}
        </p>
      </div>
    </div>
  );
}