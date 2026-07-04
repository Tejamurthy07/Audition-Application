import React, { useState, useMemo, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";

import api from "../../api/axios";

/* ---------------- VALIDATION ---------------- */
const signupSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(3, "Name must be at least 3 characters"),

    email: z
      .string()
      .trim()
      .email("Enter a valid email"),

    phoneNumber: z
      .string()
      .trim()
      .regex(/^[6-9]\d{9}$/, "Enter valid phone number"),

    password: z
      .string()
      .min(8, "Minimum 8 characters")
      .regex(/[A-Z]/, "Must include uppercase letter")
      .regex(/[a-z]/, "Must include lowercase letter")
      .regex(/[0-9]/, "Must include number")
      .regex(
        /[!@#$%^&*(),.?":{}|<>]/,
        "Must include special character"
      ),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
  });

  const password = watch("password");

  /* ---------------- PASSWORD STRENGTH ---------------- */
  const strength = useMemo(() => {
    let score = 0;

    if (password?.length >= 8) score++;
    if (/[A-Z]/.test(password || "")) score++;
    if (/[0-9]/.test(password || "")) score++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password || "")) score++;

    return score;
  }, [password]);

  const strengthLabels = [
    "Very Weak",
    "Weak",
    "Medium",
    "Strong",
    "Very Strong",
  ];

  /* ---------------- SUBMIT ---------------- */
  const onSubmit = useCallback(
    async (data) => {
      try {
        const payload = {
          fullName: data.fullName.trim(),
          email: data.email.trim().toLowerCase(),
          phoneNumber: data.phoneNumber.trim(),
          password: data.password,
          confirmPassword: data.confirmPassword,
        };

        await api.post("/auth/register", payload);

        toast.success("Account created successfully");

        reset();

        navigate("/login");
      } catch (err) {
        console.error(err);

        toast.error(
          err?.response?.data?.message ||
            "Registration failed. Please try again."
        );
      }
    },
    [navigate, reset]
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
        {/* HEADER */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-slate-800">
            Create Account
          </h1>

          <p className="text-gray-500 mt-1">
            Sign up to get started
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          {/* FULL NAME */}
          <div>
            <label className="block mb-1 font-medium">
              Full Name
            </label>

            <input
              {...register("fullName")}
              placeholder="Enter your full name"
              className="w-full border p-3 rounded-lg"
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.fullName?.message}
            </p>
          </div>

          {/* EMAIL */}
          <div>
            <label className="block mb-1 font-medium">
              Email
            </label>

            <input
              {...register("email")}
              placeholder="Enter your email"
              className="w-full border p-3 rounded-lg"
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.email?.message}
            </p>
          </div>

          {/* PHONE */}
          <div>
            <label className="block mb-1 font-medium">
              Phone Number
            </label>

            <input
              {...register("phoneNumber")}
              placeholder="Enter your phone number"
              className="w-full border p-3 rounded-lg"
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.phoneNumber?.message}
            </p>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block mb-1 font-medium">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                {...register("password")}
                placeholder="Create password"
                className="w-full border p-3 rounded-lg pr-10"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((prev) => !prev)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </button>
            </div>

            {password && (
              <p className="text-sm mt-1 text-gray-600">
                Strength: {strengthLabels[strength]}
              </p>
            )}

            <p className="text-red-500 text-sm mt-1">
              {errors.password?.message}
            </p>
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="block mb-1 font-medium">
              Confirm Password
            </label>

            <div className="relative">
              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                {...register("confirmPassword")}
                placeholder="Re-enter password"
                className="w-full border p-3 rounded-lg pr-10"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    (prev) => !prev
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showConfirmPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </button>
            </div>

            <p className="text-red-500 text-sm mt-1">
              {errors.confirmPassword?.message}
            </p>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition"
          >
            {isSubmitting
              ? "Creating Account..."
              : "Sign Up"}
          </button>
        </form>

        {/* LOGIN */}
        <p className="text-center mt-5 text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-medium hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
