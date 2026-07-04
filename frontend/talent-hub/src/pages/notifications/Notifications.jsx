import React from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import api from "../../api/axios";
import Loader from "../../components/Loader";
import EmptyState from "../../components/EmptyState";

/* ---------------- API ---------------- */

const fetchNotifications = async (userId) => {
  const res = await api.get(`/notifications/${userId}`);
  return res.data;
};

const markAsRead = async (id) => {
  await api.patch(`/notifications/${id}/read`);
};

export default function Notifications() {
  const queryClient = useQueryClient();

  /* ---------------- USER ID ---------------- */

  const userId = localStorage.getItem("userId");

  /* ---------------- NOTIFICATIONS ---------------- */

  const {
    data: notifications = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["notifications", userId],
    queryFn: () => fetchNotifications(userId),
    enabled: !!userId,
  });

  /* ---------------- MARK AS READ ---------------- */

  const mutation = useMutation({
    mutationFn: markAsRead,

    onMutate: async (id) => {
      await queryClient.cancelQueries({
        queryKey: ["notifications", userId],
      });

      const previousNotifications =
        queryClient.getQueryData([
          "notifications",
          userId,
        ]);

      queryClient.setQueryData(
        ["notifications", userId],
        (old = []) =>
          old.map((notification) =>
            notification.id === id
              ? {
                  ...notification,
                  readStatus: true,
                }
              : notification
          )
      );

      return { previousNotifications };
    },

    onError: (_error, _id, context) => {
      if (context?.previousNotifications) {
        queryClient.setQueryData(
          ["notifications", userId],
          context.previousNotifications
        );
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["notifications", userId],
      });
    },
  });

  /* ---------------- NO USER ---------------- */

  if (!userId) {
    return (
      <div className="bg-yellow-100 text-yellow-700 p-4 rounded-lg">
        User not found. Please login again.
      </div>
    );
  }

  /* ---------------- LOADING ---------------- */

  if (isLoading) {
    return (
      <Loader text="Loading notifications..." />
    );
  }

  /* ---------------- ERROR ---------------- */

  if (isError) {
    return (
      <div className="bg-red-100 text-red-700 p-4 rounded-lg">
        Failed to load notifications
      </div>
    );
  }

  /* ---------------- EMPTY ---------------- */

  if (!notifications.length) {
    return (
      <EmptyState
        title="No Notifications"
        description="You don't have any notifications yet."
      />
    );
  }

  /* ---------------- UI ---------------- */

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Notifications
      </h1>

      <div className="space-y-4">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            onClick={() =>
              !notification.readStatus &&
              mutation.mutate(notification.id)
            }
            className={`bg-white rounded-xl shadow p-5 border-l-4 cursor-pointer transition hover:shadow-md ${
              notification.readStatus
                ? "border-gray-200 opacity-70"
                : "border-blue-500"
            }`}
          >
            <h3 className="font-semibold text-lg">
              {notification.title}
            </h3>

            <p className="text-slate-700 mt-2">
              {notification.message}
            </p>

            <div className="flex justify-between items-center mt-3">
              <p className="text-sm text-slate-400">
                {new Date(
                  notification.createdAt
                ).toLocaleString()}
              </p>

              {!notification.readStatus && (
                <span className="text-xs text-blue-600 font-medium">
                  New
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}