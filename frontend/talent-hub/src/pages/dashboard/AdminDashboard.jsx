import React from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Film,
  Users,
  UserCheck,
  Activity,
} from "lucide-react";

import api from "../../api/axios";
import Loader from "../../components/Loader";

const fetchDashboardData = async () => {
  const [auditions, talents, directors] =
    await Promise.all([
      api.get("/auditions?page=0&size=1"),
      api.get("/users/role/TALENT?page=0&size=1"),
      api.get("/users/role/CASTING_DIRECTOR?page=0&size=1"),
    ]);

  return {
    totalAuditions:
      auditions.data?.totalElements || 0,

    totalTalents:
      talents.data?.totalElements || 0,

    totalDirectors:
      directors.data?.totalElements || 0,
  };
};

export default function AdminDashboard() {
  const {
    data,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["admin-dashboard"],
    queryFn: fetchDashboardData,
  });

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return (
      <div className="text-center text-red-500">
        Failed to load admin dashboard
      </div>
    );
  }

  const stats = [
    {
      title: "Total Auditions",
      value: data.totalAuditions,
      icon: <Film size={22} />,
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Total Talents",
      value: data.totalTalents,
      icon: <Users size={22} />,
      color: "from-green-500 to-green-600",
    },
    {
      title: "Casting Directors",
      value: data.totalDirectors,
      icon: <UserCheck size={22} />,
      color: "from-purple-500 to-purple-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Admin Dashboard
        </h1>

        <p className="text-slate-500 mt-1">
          System overview and analytics
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white rounded-2xl shadow-sm border p-6 hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  {item.title}
                </p>

                <h2 className="text-3xl font-bold mt-2 text-slate-800">
                  {item.value}
                </h2>
              </div>

              <div
                className={`p-3 rounded-xl bg-gradient-to-r ${item.color} text-white`}
              >
                {item.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border p-6">
        <div className="flex items-center gap-2 mb-3">
          <Activity
            size={18}
            className="text-green-500"
          />

          <h2 className="text-lg font-semibold">
            System Status
          </h2>
        </div>

        <p className="text-slate-600">
          All services are running normally.
        </p>
      </div>
    </div>
  );
}