import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "../../api/axios";
import { useState } from "react";

const fetchUsers = async () => {
  const res = await axios.get("/users?page=0&size=100");
  return res.data;
};

const deleteUser = async (id) => {
  await axios.delete(`/users/${id}`);
};

const updateRole = async ({ id, role }) => {
  const res = await axios.patch(
    `/users/${id}/role?role=${role}`
  );
  return res.data;
};

export default function Users() {
  const queryClient = useQueryClient();

  const [deletingId, setDeletingId] = useState(null);
  const [search, setSearch] = useState("");

  /* ---------------- FETCH USERS ---------------- */

  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
    staleTime: 1000 * 60 * 5,
  });

  /* ---------------- DELETE USER ---------------- */

  const deleteMutation = useMutation({
    mutationFn: deleteUser,

    onMutate: async (id) => {
      setDeletingId(id);

      await queryClient.cancelQueries({
        queryKey: ["users"],
      });

      const previousData =
        queryClient.getQueryData(["users"]);

      queryClient.setQueryData(["users"], (old) => ({
        ...old,
        content:
          old?.content?.filter(
            (user) => user.id !== id
          ) || [],
      }));

      return { previousData };
    },

    onError: (_err, _id, context) => {
      queryClient.setQueryData(
        ["users"],
        context.previousData
      );
    },

    onSettled: () => {
      setDeletingId(null);

      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });

  /* ---------------- UPDATE ROLE ---------------- */

  const updateRoleMutation = useMutation({
    mutationFn: updateRole,

    onMutate: async ({ id, role }) => {
      await queryClient.cancelQueries({
        queryKey: ["users"],
      });

      const previousData =
        queryClient.getQueryData(["users"]);

      queryClient.setQueryData(["users"], (old) => ({
        ...old,
        content:
          old?.content?.map((user) =>
            user.id === id
              ? { ...user, role }
              : user
          ) || [],
      }));

      return { previousData };
    },

    onError: (_err, _variables, context) => {
      queryClient.setQueryData(
        ["users"],
        context.previousData
      );
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (confirmed) {
      deleteMutation.mutate(id);
    }
  };

  /* ---------------- LOADING ---------------- */

  if (isLoading) {
    return (
      <div className="p-6 space-y-3 animate-pulse">
        <div className="h-6 w-52 bg-gray-200 rounded" />
        <div className="h-10 bg-gray-200 rounded" />
        <div className="h-10 bg-gray-200 rounded" />
        <div className="h-10 bg-gray-200 rounded" />
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */

  if (isError) {
    return (
      <div className="p-6 text-red-600">
        {error?.response?.data?.message ||
          "Failed to load users"}
      </div>
    );
  }

  const users = data?.content || [];

  /* ---------------- SEARCH ---------------- */

  const filteredUsers = users.filter(
    (user) =>
      `${user.fullName || ""}
       ${user.email || ""}
       ${user.role || ""}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-5">
      {/* HEADER */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-3xl font-bold">
          Users Management
        </h1>

        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="
            border
            px-4
            py-2
            rounded-lg
            w-full
            md:w-72
            focus:ring-2
            focus:ring-blue-500
            outline-none
          "
        />
      </div>

      {/* STATS */}

      <div className="bg-white rounded-xl shadow p-4">
        <p className="text-gray-600">
          Total Users
        </p>

        <h2 className="text-3xl font-bold">
          {data?.totalElements || 0}
        </h2>
      </div>

      {/* TABLE */}

      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">
                ID
              </th>
              <th className="p-4 text-left">
                Name
              </th>
              <th className="p-4 text-left">
                Email
              </th>
              <th className="p-4 text-left">
                Role
              </th>
              <th className="p-4 text-left">
                Phone
              </th>
              <th className="p-4 text-left">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr
                key={user.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="p-4">
                  {user.id}
                </td>

                <td className="p-4 font-medium">
                  {user.fullName}
                </td>

                <td className="p-4 text-gray-600">
                  {user.email}
                </td>

                <td className="p-4">
                  <select
                    value={user.role}
                    onChange={(e) =>
                      updateRoleMutation.mutate({
                        id: user.id,
                        role: e.target.value,
                      })
                    }
                    className="
                      border
                      rounded-lg
                      px-3
                      py-2
                      bg-white
                      min-w-[180px]
                    "
                  >
                    <option value="ADMIN">
                      ADMIN
                    </option>

                    <option value="CASTING_DIRECTOR">
                      CASTING_DIRECTOR
                    </option>

                    <option value="TALENT">
                      TALENT
                    </option>
                  </select>
                </td>

                <td className="p-4 text-gray-600">
                  {user.phoneNumber || "-"}
                </td>

                <td className="p-4">
                  <button
                    onClick={() =>
                      handleDelete(user.id)
                    }
                    disabled={
                      deletingId === user.id
                    }
                    className={`px-4 py-2 rounded-lg text-white ${
                      deletingId === user.id
                        ? "bg-red-300 cursor-not-allowed"
                        : "bg-red-600 hover:bg-red-700"
                    }`}
                  >
                    {deletingId === user.id
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {deleteMutation.isError && (
        <div className="text-red-600">
          Delete failed
        </div>
      )}

      {updateRoleMutation.isError && (
        <div className="text-red-600">
          Failed to update role
        </div>
      )}
    </div>
  );
}