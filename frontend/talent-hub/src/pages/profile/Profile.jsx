
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "react-toastify";

import api from "../../api/axios";
import Loader from "../../components/Loader";

export default function Profile() {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
  } = useForm();

  /* ---------------- PROFILE QUERY ---------------- */

  const { data: profile, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const res = await api.get("/users/me");
      return res.data;
    },
  });

  /* ---------------- PREFILL FORM ---------------- */

  useEffect(() => {
    if (profile) {
      reset({
        fullName: profile.fullName || "",
        phoneNumber: profile.phoneNumber || "",
      });
    }
  }, [profile, reset]);

  /* ---------------- UPDATE PROFILE ---------------- */

  const updateMutation = useMutation({
    mutationFn: async (payload) => {
      const res = await api.put(
        "/users/me",
        payload
      );

      return res.data;
    },

    onSuccess: (updatedUser) => {
      toast.success(
        "Profile updated successfully"
      );

      queryClient.setQueryData(
        ["profile"],
        updatedUser
      );
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update profile"
      );
    },
  });

  /* ---------------- IMAGE UPLOAD ---------------- */

  const imageUploadMutation = useMutation({
    mutationFn: async (file) => {
      const formData = new FormData();

      formData.append("file", file);

      const res = await api.post(
        "/media/upload",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      return res.data;
    },

    onSuccess: (media) => {
      updateMutation.mutate({
        fullName: profile.fullName,
        phoneNumber: profile.phoneNumber,
        profileImageUrl: media.url,
      });
    },

    onError: () => {
      toast.error(
        "Profile image upload failed"
      );
    },
  });

  /* ---------------- HANDLERS ---------------- */

  const onSubmit = (data) => {
    updateMutation.mutate({
      ...data,
      profileImageUrl:
        profile?.profileImageUrl || null,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    imageUploadMutation.mutate(file);
  };

  /* ---------------- LOADING ---------------- */

  if (isLoading) {
    return (
      <Loader text="Loading profile..." />
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        My Profile
      </h1>

      <div className="bg-white rounded-xl shadow p-6">

        {/* PROFILE IMAGE */}

        <div className="flex flex-col items-center mb-8">

          <img
            src={
              profile?.profileImageUrl ||
              "https://via.placeholder.com/150"
            }
            alt="Profile"
            className="
              w-36
              h-36
              rounded-full
              object-cover
              border-4
              border-slate-200
            "
          />

          <label
            className="
              mt-4
              bg-blue-600
              text-white
              px-4
              py-2
              rounded-lg
              cursor-pointer
            "
          >
            {imageUploadMutation.isPending
              ? "Uploading..."
              : "Change Photo"}

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              hidden
            />
          </label>

        </div>

        {/* PROFILE INFO */}

        <div className="grid md:grid-cols-2 gap-6 mb-8">

          <div>
            <label className="text-sm text-slate-500">
              Email
            </label>

            <input
              value={profile?.email || ""}
              disabled
              className="
                w-full
                border
                rounded-lg
                p-3
                bg-slate-100
                mt-1
              "
            />
          </div>

          <div>
            <label className="text-sm text-slate-500">
              Role
            </label>

            <input
              value={profile?.role || ""}
              disabled
              className="
                w-full
                border
                rounded-lg
                p-3
                bg-slate-100
                mt-1
              "
            />
          </div>

        </div>

        {/* UPDATE FORM */}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          <div>
            <label className="font-medium">
              Full Name
            </label>

            <input
              {...register("fullName")}
              className="
                w-full
                border
                rounded-lg
                p-3
                mt-1
              "
            />
          </div>

          <div>
            <label className="font-medium">
              Phone Number
            </label>

            <input
              {...register("phoneNumber")}
              className="
                w-full
                border
                rounded-lg
                p-3
                mt-1
              "
            />
          </div>

          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="
              bg-blue-600
              text-white
              px-6
              py-3
              rounded-lg
            "
          >
            {updateMutation.isPending
              ? "Updating..."
              : "Update Profile"}
          </button>

        </form>

      </div>
    </div>
  );
}

