import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  PlusCircle,
  Users,
  Briefcase,
  Clock,
  CheckCircle,
  Eye,
} from "lucide-react";

import api from "../../api/axios";
import Loader from "../../components/Loader";

/* ================= DASHBOARD ================= */

export default function CastingDashboard() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["casting-dashboard"],
    queryFn: async () => {
      const [statsRes, auditionsRes] = await Promise.all([
        api.get("/auditions/dashboard/stats"),
        api.get("/auditions/my?page=0&size=5"),
      ]);

      return {
        stats: statsRes.data || {},
        auditions: auditionsRes.data?.content || [],
      };
    },
  });

  if (isLoading) return <Loader />;

  if (isError) {
    return (
      <div className="bg-red-50 text-red-600 p-6 rounded-xl">
        Failed to load dashboard
      </div>
    );
  }

  const stats = data?.stats;

  return (
    <div className="space-y-10">

      {/* ================= HERO ================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 text-white shadow-lg">

        <div className="p-10">
          <h1 className="text-4xl font-bold">
            Casting Director Dashboard
          </h1>

          <p className="mt-2 text-blue-100 max-w-xl">
            Manage auditions, review applications, and discover top talent from a centralized workspace.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">

            <Link
              to="/auditions/create"
              className="bg-white text-indigo-600 px-5 py-3 rounded-xl font-semibold hover:bg-slate-100 transition"
            >
              + Create Audition
            </Link>

            <Link
              to="/auditions/my"
              className="bg-white/10 border border-white/20 px-5 py-3 rounded-xl hover:bg-white/20 transition"
            >
              Manage Auditions
            </Link>

          </div>
        </div>
      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-6">

        <StatCard
          title="Total"
          value={stats.totalAuditions}
          icon={<Briefcase />}
          color="blue"
        />

        <StatCard
          title="Open"
          value={stats.openAuditions}
          icon={<CheckCircle />}
          color="green"
        />

        <StatCard
          title="Active"
          value={stats.activeAuditions}
          icon={<Users />}
          color="purple"
        />

        <StatCard
          title="Closed"
          value={stats.closedAuditions}
          icon={<Clock />}
          color="red"
        />

        <StatCard
          title="Upcoming"
          value={stats.upcomingAuditions}
          icon={<Eye />}
          color="orange"
        />

      </div>

      {/* ================= QUICK ACTIONS ================= */}
      <div className="bg-white rounded-3xl shadow-sm p-7">

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Quick Actions</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

          <ActionCard
            icon={<PlusCircle className="text-blue-600" />}
            title="Create Audition"
            description="Post a casting call"
            link="/auditions/create"
            color="blue"
          />

          <ActionCard
            icon={<Briefcase className="text-indigo-600" />}
            title="My Auditions"
            description="Manage listings"
            link="/auditions/my"
            color="indigo"
          />

         <ActionCard
  icon={<Users className="text-emerald-600" />}
  title="Applications"
  description="Review applicants"
  link="/auditions/my"
  color="emerald"
/>

          <ActionCard
            icon={<Eye className="text-orange-600" />}
            title="Public Auditions"
            description="Browse listings"
            link="/auditions"
            color="orange"
          />

        </div>
      </div>

      {/* ================= RECENT AUDITIONS ================= */}
      <div className="bg-white rounded-3xl shadow-sm overflow-hidden">

        <div className="px-6 py-5 border-b flex items-center justify-between">
          <h2 className="text-xl font-bold">Recent Auditions</h2>

          <Link
            to="/auditions/my"
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            View all →
          </Link>
        </div>

        {data.auditions.length === 0 ? (
          <div className="p-10 text-center text-gray-500">
            No auditions available
          </div>
        ) : (
          <div className="divide-y">

            {data.auditions.map((a) => (
              <div
                key={a.id}
                className="p-5 flex items-center justify-between hover:bg-slate-50 transition"
              >

                {/* LEFT */}
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {a.title}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    {a.location} • {a.currentApplications ?? 0} applicants
                  </p>
                </div>

                {/* RIGHT */}
                <div className="flex items-center gap-3">

                  <StatusBadge status={a.status} />

                  <Link
                    to={`/auditions/${a.id}`}
                    className="px-4 py-2 text-sm rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
                  >
                    View
                  </Link>

                </div>

              </div>
            ))}

          </div>
        )}
      </div>

    </div>
  );
}

/* ================= STAT CARD ================= */

function StatCard({ title, value, icon, color }) {
  const colors = {
    blue: "from-blue-500 to-blue-700",
    green: "from-green-500 to-green-700",
    purple: "from-purple-500 to-purple-700",
    red: "from-red-500 to-red-700",
    orange: "from-orange-500 to-orange-700",
  };

  return (
    <div className={`bg-gradient-to-r ${colors[color]} text-white rounded-3xl p-6 shadow-lg`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm opacity-90">{title}</p>
          <h2 className="text-3xl font-bold mt-2">
            {value ?? 0}
          </h2>
        </div>
        <div className="opacity-80">{icon}</div>
      </div>
    </div>
  );
}

/* ================= ACTION CARD ================= */

function ActionCard({ icon, title, description, link, color }) {
  const hover = {
    blue: "hover:bg-blue-50 hover:border-blue-200",
    indigo: "hover:bg-indigo-50 hover:border-indigo-200",
    emerald: "hover:bg-emerald-50 hover:border-emerald-200",
    orange: "hover:bg-orange-50 hover:border-orange-200",
  };

  return (
    <Link
      to={link}
      className={`border rounded-2xl p-5 transition hover:shadow-md ${hover[color]}`}
    >
      <div className="p-2 w-fit rounded-xl bg-gray-50">
        {icon}
      </div>

      <h3 className="font-semibold mt-4 text-gray-800">
        {title}
      </h3>

      <p className="text-sm text-gray-500 mt-1">
        {description}
      </p>
    </Link>
  );
}

/* ================= STATUS BADGE ================= */

function StatusBadge({ status }) {
  const styles = {
    OPEN: "bg-green-100 text-green-700",
    CLOSED: "bg-red-100 text-red-700",
    CANCELLED: "bg-gray-100 text-gray-700",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-700"}`}>
      {status}
    </span>
  );
}