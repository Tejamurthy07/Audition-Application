import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

// Auth
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";

// Layout
import DashboardLayout from "./layouts/DashboardLayout";

// Protected Route
import ProtectedRoute from "./components/ProtectedRoute";

// Dashboards
import UserDashboard from "./pages/dashboard/UserDashboard";
import CastingDashboard from "./pages/dashboard/CastingDashboard";
import AdminDashboard from "./pages/dashboard/AdminDashboard";

// Auditions
import Auditions from "./pages/auditions/Auditions";
import AuditionDetails from "./pages/auditions/AuditionDetails";
import CreateAudition from "./pages/auditions/CreateAudition";
import EditAudition from "./pages/auditions/EditAudition";
import MyAuditions from "./pages/auditions/MyAuditions";

// Applications
import ApplyAudition from "./pages/applications/ApplyAudition";
import MyApplications from "./pages/applications/MyApplication";
import Applicants from "./pages/applications/Applicants";

// Admin Users
import Users from "./pages/users/Users";

// Other modules
import Notifications from "./pages/notifications/Notifications";
import MediaUpload from "./pages/media/MediaUpload";
import Profile from "./pages/profile/Profile";

const App = () => {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} />

      <Routes>
        {/* ================= PUBLIC ROUTES ================= */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ================= PROTECTED ROUTES ================= */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          {/* Dashboards */}
          <Route path="/dashboard/user" element={<UserDashboard />} />
          <Route path="/dashboard/casting" element={<CastingDashboard />} />
          <Route path="/dashboard/admin" element={<AdminDashboard />} />

          {/* Auditions */}
          <Route path="/auditions" element={<Auditions />} />
          <Route path="/auditions/:id" element={<AuditionDetails />} />
          <Route path="/auditions/create" element={<CreateAudition />} />
          <Route path="/auditions/edit/:id" element={<EditAudition />} />
          <Route path="/auditions/my" element={<MyAuditions />} />

          {/* Applications */}
          <Route path="/applications/apply/:id" element={<ApplyAudition />} />
          <Route path="/applications/my" element={<MyApplications />} />
          <Route
            path="/applications/:auditionId"
            element={<Applicants />}
          />

          {/* Admin */}
          <Route path="/users" element={<Users />} />

          {/* Extra modules */}
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/media" element={<MediaUpload />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* ================= FALLBACK ================= */}
        <Route path="*" element={<div>404 - Page Not Found</div>} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;