// import {
//   LayoutDashboard,
//   Film,
//   FileText,
//   User,
//   Bell,
// } from "lucide-react";

// import { NavLink } from "react-router-dom";

// export default function Sidebar() {
//   const role = localStorage.getItem("role") || "TALENT";

//   const IconWithBadge = ({ icon }) => (
//     <div className="relative">
//       {icon}
//       <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
//     </div>
//   );

//   const menu = {
//     TALENT: [
//       {
//         name: "Dashboard",
//         icon: <LayoutDashboard size={18} />,
//         path: "/dashboard/user",
//       },
//       {
//         name: "Auditions",
//         icon: <Film size={18} />,
//         path: "/auditions",
//       },
//       {
//         name: "My Applications",
//         icon: <FileText size={18} />,
//         path: "/applications/my",
//       },
//       {
//         name: "Profile",
//         icon: <User size={18} />,
//         path: "/profile",
//       },
//       {
//         name: "Notifications",
//         icon: <Bell size={18} />,
//         path: "/notifications",
//       },
//     ],

//     CASTING_DIRECTOR: [
//       {
//         name: "Dashboard",
//         icon: <LayoutDashboard size={18} />,
//         path: "/dashboard/casting",
//       },
//       {
//         name: "My Auditions",
//         icon: <Film size={18} />,
//         path: "/auditions/my",
//       },

//       // ✅ FIXED: NO dynamic param here
//       // {
//       //   name: "Applicants",
//       //   icon: <FileText size={18} />,
//       //   path: "/auditions/my",
//       // },

//       {
//         name: "Notifications",
//         icon: <IconWithBadge icon={<Bell size={18} />} />,
//         path: "/notifications",
//       },
//       {
//         name: "Profile",
//         icon: <User size={18} />,
//         path: "/profile",
//       },
//     ],

//     ADMIN: [
//       {
//         name: "Dashboard",
//         icon: <LayoutDashboard size={18} />,
//         path: "/dashboard/admin",
//       },
//       {
//         name: "Users",
//         icon: <User size={18} />,
//         path: "/users",
//       },
//       {
//         name: "Auditions",
//         icon: <Film size={18} />,
//         path: "/auditions",
//       },
//       {
//         name: "Notifications",
//         icon: <Bell size={18} />,
//         path: "/notifications",
//       },
//     ],
//   };

//   const activeMenu = menu[role] || menu.TALENT;

//   return (
//     <aside className="w-64 bg-slate-900 text-white h-screen sticky top-0 flex flex-col">

//       {/* LOGO */}
//       <div className="p-6 text-2xl font-bold border-b border-slate-700">
//         AH
//       </div>

//       {/* MENU */}
//       <nav className="p-4 space-y-2 flex-1">
//         {activeMenu.map((item) => (
//           <NavLink
//             key={item.path}
//             to={item.path}
//             className={({ isActive }) =>
//               `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group
//               ${
//                 isActive
//                   ? "bg-blue-600 text-white shadow-md"
//                   : "text-slate-300 hover:bg-slate-800 hover:text-white"
//               }`
//             }
//           >
//             <span className="group-hover:scale-110 transition-transform">
//               {item.icon}
//             </span>

//             <span className="text-sm font-medium">
//               {item.name}
//             </span>
//           </NavLink>
//         ))}
//       </nav>

//       {/* FOOTER */}
//       <div className="p-4 text-xs text-slate-400 border-t border-slate-700">
//         Audition Hub v1.0
//       </div>
//     </aside>
//   );
// }



import {
  LayoutDashboard,
  Film,
  FileText,
  User,
  Bell,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "../api/axios";

/* ---------------- NOTIFICATION API ---------------- */

const fetchNotifications = async () => {
  const userId = localStorage.getItem("userId");

  if (!userId) {
    return [];
  }

  const res = await axios.get(`/notifications/${userId}`);

  return res.data;
};

/* ---------------- BADGE COMPONENT ---------------- */

function IconWithBadge({ icon }) {
  const { data = [] } = useQuery({
    queryKey: ["notifications"],
    queryFn: fetchNotifications,
    refetchInterval: 30000,
    refetchOnWindowFocus: true,
    retry: false,
  });

  const notifications = Array.isArray(data)
    ? data
    : data?.content || [];

  const unreadCount = notifications.filter(
    (n) => !n.readStatus
  ).length;

  return (
    <div className="relative">
      {icon}

      {unreadCount > 0 && (
        <span
          className="
            absolute
            -top-2
            -right-2
            min-w-[18px]
            h-[18px]
            px-1
            flex
            items-center
            justify-center
            rounded-full
            bg-red-500
            text-white
            text-[10px]
            font-bold
          "
        >
          {unreadCount > 99 ? "99+" : unreadCount}
        </span>
      )}
    </div>
  );
}

/* ---------------- SIDEBAR ---------------- */

export default function Sidebar() {
  const role = localStorage.getItem("role") || "TALENT";

  const menu = {
    TALENT: [
      {
        name: "Dashboard",
        icon: <LayoutDashboard size={18} />,
        path: "/dashboard/user",
      },
      {
        name: "Auditions",
        icon: <Film size={18} />,
        path: "/auditions",
      },
      {
        name: "My Applications",
        icon: <FileText size={18} />,
        path: "/applications/my",
      },
      {
        name: "Profile",
        icon: <User size={18} />,
        path: "/profile",
      },
      {
        name: "Notifications",
        icon: <IconWithBadge icon={<Bell size={18} />} />,
        path: "/notifications",
      },
    ],

    CASTING_DIRECTOR: [
      {
        name: "Dashboard",
        icon: <LayoutDashboard size={18} />,
        path: "/dashboard/casting",
      },
      {
        name: "My Auditions",
        icon: <Film size={18} />,
        path: "/auditions/my",
      },
      {
        name: "Notifications",
        icon: <IconWithBadge icon={<Bell size={18} />} />,
        path: "/notifications",
      },
      {
        name: "Profile",
        icon: <User size={18} />,
        path: "/profile",
      },
    ],

    ADMIN: [
      {
        name: "Dashboard",
        icon: <LayoutDashboard size={18} />,
        path: "/dashboard/admin",
      },
      {
        name: "Users",
        icon: <User size={18} />,
        path: "/users",
      },
      {
        name: "Auditions",
        icon: <Film size={18} />,
        path: "/auditions",
      },
      {
        name: "Notifications",
        icon: <IconWithBadge icon={<Bell size={18} />} />,
        path: "/notifications",
      },
    ],
  };

  const activeMenu = menu[role] || menu.TALENT;

  return (
    <aside className="w-64 bg-slate-900 text-white h-screen sticky top-0 flex flex-col">
      {/* LOGO */}
      <div className="p-6 text-2xl font-bold border-b border-slate-700">
        AH
      </div>

      {/* MENU */}
      <nav className="p-4 space-y-2 flex-1">
        {activeMenu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group ${
                isActive
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <span className="group-hover:scale-110 transition-transform">
              {item.icon}
            </span>

            <span className="text-sm font-medium">
              {item.name}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* FOOTER */}
      <div className="p-4 text-xs text-slate-400 border-t border-slate-700">
        Audition Hub v1.0
      </div>
    </aside>
  );
}