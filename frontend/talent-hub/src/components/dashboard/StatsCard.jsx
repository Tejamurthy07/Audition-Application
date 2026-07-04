import React from "react";

export default function StatsCard({
  title,
  value,
  icon,
  subtitle,
  trend, // optional: "up" | "down"
  loading = false,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6 hover:shadow-md transition">

      {/* CONTENT */}
      <div className="flex justify-between items-start gap-4">

        <div className="flex-1">

          {/* TITLE */}
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          {/* VALUE */}
          {loading ? (
            <div className="h-8 w-24 bg-gray-200 rounded mt-2 animate-pulse" />
          ) : (
            <h2 className="text-3xl font-bold mt-2 text-slate-800">
              {value ?? 0}
            </h2>
          )}

          {/* SUBTITLE + TREND */}
          <div className="flex items-center gap-2 mt-2">

            {subtitle && (
              <p className="text-xs text-slate-400">
                {subtitle}
              </p>
            )}

            {trend && !loading && (
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  trend === "up"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {trend === "up" ? "▲ Up" : "▼ Down"}
              </span>
            )}

          </div>

        </div>

        {/* ICON */}
        {icon && (
          <div className="text-3xl text-slate-500 shrink-0">
            {icon}
          </div>
        )}

      </div>

    </div>
  );
}