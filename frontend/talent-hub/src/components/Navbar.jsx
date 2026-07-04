import { Bell, LogOut, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useQueryClient, useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axios from "../api/axios";

const fetchNotifications = async () => {
  const userId = localStorage.getItem("userId");

  if (!userId) return [];

  const res = await axios.get(`/notifications/${userId}`);
  return res.data;
};

export default function Navbar() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data = [] } = useQuery({
    queryKey: ["notifications"],
    queryFn: fetchNotifications,
    refetchInterval: 30000,
    refetchOnWindowFocus: true,
  });

  const notifications = Array.isArray(data)
    ? data
    : data?.content || [];

  const unreadCount = notifications.filter(
    (n) => !n.readStatus
  ).length;

  const handleLogout = () => {
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("userId");

      queryClient.clear();

      toast.success("Logged out successfully");

      navigate("/login", { replace: true });
    } catch (error) {
      toast.error("Logout failed");
      console.error(error);
    }
  };

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6 sticky top-0 z-50">
      <div
        className="cursor-pointer"
        onClick={() => navigate("/dashboard")}
      >
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">
          Audition Hub
        </h1>
      </div>

      <div className="flex items-center gap-4">
        {/* NOTIFICATIONS */}
        <button
          onClick={() => navigate("/notifications")}
          className="relative p-2 rounded-full hover:bg-gray-100 transition"
        >
          <Bell size={20} className="text-slate-600" />

          {unreadCount > 0 && (
            <span
              className="
                absolute
                -top-1
                -right-1
                bg-red-500
                text-white
                text-[10px]
                font-bold
                rounded-full
                min-w-[18px]
                h-[18px]
                flex
                items-center
                justify-center
              "
            >
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </button>

        {/* PROFILE */}
        <button
          onClick={() => navigate("/profile")}
          className="p-2 rounded-full hover:bg-gray-100 transition"
        >
          <User size={20} className="text-slate-600" />
        </button>

        {/* LOGOUT */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-500 hover:text-red-600 transition px-3 py-2 rounded-lg hover:bg-red-50"
        >
          <LogOut size={18} />
          <span className="text-sm font-medium">
            Logout
          </span>
        </button>
      </div>
    </header>
  );
}