import React, { useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";

import api from "../../api/axios";

/* ---------------- VALIDATION ---------------- */
const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

/* ---------------- ROLE ROUTES ---------------- */
const ROLE_ROUTES = {
  ADMIN: "/dashboard/admin",
  CASTING_DIRECTOR: "/dashboard/casting",
  TALENT: "/dashboard/user",
};

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  /* ---------------- SUBMIT ---------------- */
  const onSubmit = useCallback(
    async (data) => {
      try {
        const response = await api.post("/auth/login", {
          email: data.email.trim().toLowerCase(),
          password: data.password,
        });

        console.log(response);

        const { accessToken, role,userId } = response.data;

        // store auth
        localStorage.setItem("token", accessToken);
        localStorage.setItem("role", role);
        localStorage.setItem("userId",userId);

        toast.success("Login successful");

        // role-based navigation (scalable)
        const redirectPath =
          ROLE_ROUTES[role] || "/dashboard/user";

        navigate(redirectPath);
      } catch (err) {
        toast.error(
          err?.response?.data?.message ||
            "Invalid email or password"
        );
      }
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        {/* HEADER */}
        <h2 className="text-3xl font-bold text-center text-slate-800">
          Sign In
        </h2>

        <p className="text-center text-sm text-gray-500 mt-2">
          Welcome back! Please enter your credentials.
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">

          {/* EMAIL */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Email
            </label>

            <input
              type="email"
              {...register("email")}
              placeholder="Enter your email"
              className="w-full border px-4 py-3 rounded-lg mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.email?.message}
            </p>
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <label className="text-sm font-medium text-gray-700">
              Password
            </label>

            <input
              type={showPassword ? "text" : "password"}
              {...register("password")}
              placeholder="Enter your password"
              className="w-full border px-4 py-3 rounded-lg mt-1 pr-10 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-10 text-gray-500"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>

            <p className="text-red-500 text-sm mt-1">
              {errors.password?.message}
            </p>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-lg font-medium"
          >
            {isSubmitting ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {/* SIGNUP LINK */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-600 font-medium hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}