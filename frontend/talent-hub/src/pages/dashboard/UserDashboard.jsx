import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function UserDashboard() {
  const navigate = useNavigate();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["dashboard-auditions"],
    queryFn: async () => {
      const res = await api.get("/auditions?page=0&size=6");
      return res.data;
    },
  });

  /* ---------------- LOADING UI ---------------- */
  if (isLoading) {
    return (
      <div className="p-6 space-y-6 animate-pulse">
        <div className="h-10 w-1/3 bg-gray-200 rounded" />

        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-xl" />
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-40 bg-gray-200 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  /* ---------------- ERROR UI ---------------- */
  if (isError) {
    return (
      <div className="p-6 text-red-600">
        {error?.response?.data?.message ||
          "Failed to load dashboard"}
      </div>
    );
  }

  const auditions = data?.content || [];

  const stats = [
    {
      label: "Total Auditions",
      value: data?.totalElements || auditions.length,
      color: "from-blue-500 to-blue-600",
    },
    {
      label: "Open Auditions",
      value: auditions.filter((a) => a.status === "OPEN").length,
      color: "from-green-500 to-green-600",
    },
    {
      label: "Recent Listings",
      value: auditions.length,
      color: "from-purple-500 to-purple-600",
    },
  ];

  return (
    <div className="p-6 space-y-8 bg-gray-50 min-h-screen">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h1>
        <p className="text-gray-500">
          Overview of your audition activity
        </p>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {stats.map((stat, index) => (
          <div
            key={index}
            className={`p-6 rounded-2xl shadow-md text-white bg-gradient-to-r ${stat.color} hover:scale-105 transition-transform duration-300`}
          >
            <h3 className="text-sm opacity-90">
              {stat.label}
            </h3>
            <p className="text-3xl font-bold mt-2">
              {stat.value}
            </p>
          </div>
        ))}

      </div>

      {/* SECTION HEADER */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">
          Recent Auditions
        </h2>

        <button
          onClick={() => navigate("/auditions")}
          className="text-blue-600 font-medium hover:underline"
        >
          View All
        </button>
      </div>

      {/* AUDITION CARDS */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {auditions.map((audition) => (
          <div
            key={audition.id}
            className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition duration-300"
          >

            {/* TITLE */}
            <h3 className="text-lg font-semibold text-gray-800">
              {audition.title}
            </h3>

            {/* LOCATION */}
            <p className="text-gray-500 mt-1">
              {audition.location}
            </p>

            {/* TAGS */}
            <div className="flex gap-2 mt-3 flex-wrap">

              <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700">
                {audition.auditionType}
              </span>

              <span
                className={`text-xs px-3 py-1 rounded-full ${
                  audition.status === "OPEN"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {audition.status}
              </span>

            </div>

            {/* BUTTON */}
            <button
              onClick={() =>
                navigate(`/auditions/${audition.id}`)
              }
              className="mt-5 w-full bg-gray-900 text-white py-2 rounded-xl hover:bg-gray-800 transition"
            >
              View Details
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}