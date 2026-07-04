import React, { useState, useMemo } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import axios from "../../api/axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

/* ================= API ================= */

const fetchMyAuditions = async () => {
  const res = await axios.get("/auditions/my?page=0&size=20");
  return res.data;
};

const deleteAudition = async (id) => {
  await axios.delete(`/auditions/${id}`);
};

const closeAudition = async (id) => {
  const res = await axios.put(`/auditions/${id}/close`);
  return res.data;
};

/* ================= STATUS STYLES ================= */

const statusStyles = {
  OPEN: "bg-green-100 text-green-700",
  CLOSED: "bg-red-100 text-red-700",
  CANCELLED: "bg-gray-100 text-gray-700",
};

/* ================= COMPONENT ================= */

export default function MyAuditions() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [closingId, setClosingId] = useState(null);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["my-auditions"],
    queryFn: fetchMyAuditions,
    staleTime: 1000 * 60 * 5,
  });

  /* ================= DELETE ================= */

  const deleteMutation = useMutation({
    mutationFn: deleteAudition,

    onMutate: async (id) => {
      setDeletingId(id);

      await queryClient.cancelQueries({
        queryKey: ["my-auditions"],
      });

      const previous = queryClient.getQueryData(["my-auditions"]);

      queryClient.setQueryData(["my-auditions"], (old) => ({
        ...old,
        content: old?.content?.filter((a) => a.id !== id) || [],
      }));

      return { previous };
    },

    onError: (error, variables, context) => {
      queryClient.setQueryData(["my-auditions"], context.previous);
      toast.error("Failed to delete audition");
    },

    onSuccess: () => {
      toast.success("Audition deleted");
    },

    onSettled: () => {
      setDeletingId(null);
      queryClient.invalidateQueries({ queryKey: ["my-auditions"] });
    },
  });

  /* ================= CLOSE ================= */

  const closeMutation = useMutation({
    mutationFn: closeAudition,

    onMutate: (id) => setClosingId(id),

    onSuccess: () => {
      toast.success("Audition closed");
      queryClient.invalidateQueries({ queryKey: ["my-auditions"] });
    },

    onError: () => {
      toast.error("Failed to close audition");
    },

    onSettled: () => setClosingId(null),
  });

  /* ================= FILTERED LIST ================= */

  const auditions = useMemo(() => {
    return (
      data?.content?.filter((a) =>
        a.title?.toLowerCase().includes(search.toLowerCase())
      ) || []
    );
  }, [data, search]);

  /* ================= STATS ================= */

  const stats = useMemo(() => {
    const total = data?.content?.length || 0;

    return {
      total,
      open: data?.content?.filter((a) => a.status === "OPEN").length || 0,
      closed: data?.content?.filter((a) => a.status === "CLOSED").length || 0,
      upcoming:
        data?.content?.filter(
          (a) => new Date(a.auditionDate) > new Date()
        ).length || 0,
    };
  }, [data]);

  /* ================= LOADING ================= */

  if (isLoading) {
    return <div className="p-8">Loading auditions...</div>;
  }

  /* ================= ERROR ================= */

  if (isError) {
    return (
      <div className="p-8 text-red-600">
        {error?.response?.data?.message || "Failed to load auditions"}
      </div>
    );
  }

  /* ================= UI ================= */

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">My Auditions</h1>
          <p className="text-gray-500">Manage all your casting calls</p>
        </div>

        <button
          onClick={() => navigate("/auditions/create")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
        >
          Create Audition
        </button>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-4 gap-4">
        <StatCard title="Total" value={stats.total} bg="bg-blue-600" />
        <StatCard title="Open" value={stats.open} bg="bg-green-600" />
        <StatCard title="Closed" value={stats.closed} bg="bg-red-600" />
        <StatCard title="Upcoming" value={stats.upcoming} bg="bg-orange-500" />
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search auditions..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-xl p-3"
      />

      {/* LIST */}
      {auditions.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center text-gray-500">
          No auditions found
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-6">
          {auditions.map((audition) => (
            <div
              key={audition.id}
              className="bg-white rounded-2xl overflow-hidden shadow border"
            >
              {/* IMAGE */}
              {audition.bannerUrl && (
                <img
                  src={audition.bannerUrl}
                  alt={audition.title}
                  className="w-full h-52 object-cover"
                />
              )}

              <div className="p-5">
                {/* TITLE + STATUS */}
                <div className="flex justify-between">
                  <h2 className="font-bold text-xl">{audition.title}</h2>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      statusStyles[audition.status] ||
                      "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {audition.status}
                  </span>
                </div>

                {/* DESCRIPTION */}
                <p className="text-gray-600 mt-3 line-clamp-2">
                  {audition.description}
                </p>

                {/* INFO */}
                <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
                  <Info label="Type" value={audition.type} />
                  <Info label="Role" value={audition.roleType} />
                  <Info label="Language" value={audition.language} />
                  <Info label="Age" value={audition.ageGroup} />
                  <Info label="Gender" value={audition.genderPreference} />
                  <Info label="Location" value={audition.location} />
                </div>

                {/* ACTIONS */}
                <div className="mt-5 flex flex-wrap gap-2">

                  <button
                    onClick={() =>
                      navigate(`/auditions/${audition.id}`)
                    }
                    className="bg-slate-700 text-white px-4 py-2 rounded-lg"
                  >
                    View
                  </button>

                  <button
                    onClick={() =>
                      navigate(`/auditions/edit/${audition.id}`)
                    }
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                  >
                    Edit
                  </button>

                  {/* ✅ REVIEW APPLICANTS BUTTON */}
                  <button
                    onClick={() =>
                      navigate(`/applications/${audition.id}`)
                    }
                    className="bg-emerald-600 text-white px-4 py-2 rounded-lg"
                  >
                    Review Applicants
                  </button>

                  {audition.status === "OPEN" && (
                    <button
                      onClick={() => closeMutation.mutate(audition.id)}
                      disabled={closingId === audition.id}
                      className="bg-orange-500 text-white px-4 py-2 rounded-lg"
                    >
                      {closingId === audition.id ? "Closing..." : "Close"}
                    </button>
                  )}

                  <button
                    onClick={() => {
                      if (window.confirm("Delete audition?")) {
                        deleteMutation.mutate(audition.id);
                      }
                    }}
                    disabled={deletingId === audition.id}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg"
                  >
                    {deletingId === audition.id ? "Deleting..." : "Delete"}
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================= COMPONENTS ================= */

function StatCard({ title, value, bg }) {
  return (
    <div className={`${bg} text-white rounded-2xl p-6`}>
      <p>{title}</p>
      <h2 className="text-4xl font-bold mt-2">{value}</h2>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <p className="text-gray-400 text-xs">{label}</p>
      <p className="font-medium">{value || "-"}</p>
    </div>
  );
}