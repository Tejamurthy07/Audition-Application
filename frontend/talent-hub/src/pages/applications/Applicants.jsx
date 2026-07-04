import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import axios from "../../api/axios";
import { toast } from "react-toastify";

/* ---------------- API ---------------- */

const fetchApplicants = async (auditionId) => {
  const res = await axios.get(`/applications/audition/${auditionId}`);
  return res.data;
};

/* ✅ FIXED API (MATCHES SPRING BOOT) */
const updateStatus = async ({ id, status }) => {
  const res = await axios.put(
    `/applications/${id}/status/${status}`
  );
  return res.data;
};

/* ---------------- COMPONENT ---------------- */

export default function Applicants() {
  const { auditionId } = useParams();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["applicants", auditionId],
    queryFn: () => fetchApplicants(auditionId),
    enabled: !!auditionId,
  });

 const mutation = useMutation({
  mutationFn: updateStatus,

  onMutate: async ({ id, status }) => {
    await queryClient.cancelQueries({
      queryKey: ["applicants", auditionId],
    });

    const previousData = queryClient.getQueryData([
      "applicants",
      auditionId,
    ]);

    queryClient.setQueryData(
      ["applicants", auditionId],
      (old) => {
        if (!old) return old;

        // If response is array
        if (Array.isArray(old)) {
          return old.map((app) =>
            app.id === id
              ? { ...app, status }
              : app
          );
        }

        // If response is paginated { content: [...] }
        if (Array.isArray(old.content)) {
          return {
            ...old,
            content: old.content.map((app) =>
              app.id === id
                ? { ...app, status }
                : app
            ),
          };
        }

        return old;
      }
    );

    return { previousData };
  },

  onError: (err, _, context) => {
    console.error("ERROR:", err);

    queryClient.setQueryData(
      ["applicants", auditionId],
      context?.previousData
    );

    toast.error(
      err?.response?.data?.message ||
      "Failed to update application status"
    );
  },

  onSuccess: (_, variables) => {
    toast.success(
      `${variables.status} successfully`
    );
  },

  onSettled: () => {
    queryClient.invalidateQueries({
      queryKey: ["applicants", auditionId],
    });
  },
});
  /* ---------------- LOADING ---------------- */

  if (isLoading) {
    return (
      <div className="p-8 space-y-4 animate-pulse">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-20 bg-gray-200 rounded-2xl" />
        ))}
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */

  if (isError) {
    return (
      <div className="p-8 text-red-600 font-medium">
        Failed to load applicants
      </div>
    );
  }

  const applicants = Array.isArray(data)
    ? data
    : data?.content || [];

  /* ---------------- EMPTY ---------------- */

  if (!applicants.length) {
    return (
      <div className="p-10 text-center text-gray-500">
        No applicants found for this audition
      </div>
    );
  }

  /* ---------------- UI ---------------- */

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Applicants
          </h1>
          <p className="text-gray-500 text-sm">
            Review and manage candidate applications
          </p>
        </div>

        <div className="text-sm text-gray-500">
          Total:{" "}
          <span className="font-semibold text-gray-800">
            {applicants.length}
          </span>
        </div>
      </div>

      {/* LIST */}
      <div className="space-y-4">

        {applicants.map((app) => (
          <div
            key={app.id}
            className="bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md transition flex items-center justify-between"
          >

            {/* LEFT */}
            <div className="flex items-center gap-4">

              {/* Avatar */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold uppercase">
                {app.userName?.charAt(0) || "U"}
              </div>

              {/* INFO */}
              <div>
                <h2 className="font-semibold text-gray-900">
                  {app.userName || "Unknown User"}
                </h2>

                <p className="text-sm text-gray-500">
                  Applied for audition
                </p>

                {/* STATUS */}
                <span
                  className={`inline-block mt-1 px-3 py-1 text-xs font-semibold rounded-full ${
                    app.status === "APPROVED"
                      ? "bg-green-100 text-green-700"
                      : app.status === "REJECTED"
                      ? "bg-red-100 text-red-700"
                      : app.status === "SHORTLISTED"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {app.status}
                </span>
              </div>
            </div>

            {/* ACTIONS */}
            <div className="flex gap-2 flex-wrap justify-end">

              <button
                disabled={mutation.isPending}
                onClick={() =>
                  mutation.mutate({
                    id: app.id,
                    status: "SHORTLISTED",
                  })
                }
                className="px-4 py-2 rounded-lg text-sm bg-yellow-500 hover:bg-yellow-600 text-white disabled:opacity-50"
              >
                Shortlist
              </button>

              <button
                disabled={mutation.isPending}
                onClick={() =>
                  mutation.mutate({
                    id: app.id,
                    status: "APPROVED",
                  })
                }
                className="px-4 py-2 rounded-lg text-sm bg-green-600 hover:bg-green-700 text-white disabled:opacity-50"
              >
                Approve
              </button>

              <button
                disabled={mutation.isPending}
                onClick={() =>
                  mutation.mutate({
                    id: app.id,
                    status: "REJECTED",
                  })
                }
                className="px-4 py-2 rounded-lg text-sm bg-red-600 hover:bg-red-700 text-white disabled:opacity-50"
              >
                Reject
              </button>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}