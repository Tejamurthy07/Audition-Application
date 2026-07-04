import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import api from "../../api/axios";

/* ---------------- VALIDATION ---------------- */

const schema = z.object({
  title: z.string().min(3, "Title is required"),
  description: z.string().optional(),
  location: z.string().optional(),
  type: z.string().min(1, "Select audition type"),
  roleType: z.string().optional(),
  language: z.string().optional(),
  genderPreference: z.string().optional(),
  ageGroup: z.string().optional(),
  auditionDate: z.string().min(1, "Audition date is required"),
  applicationDeadline: z.string().min(1, "Application deadline is required"),
  maxParticipants: z.coerce.number().min(1),
  organizerName: z.string().optional(),
  contactEmail: z.string().email().optional().or(z.literal("")),
  bannerUrl: z.string().optional(),
});

/* ---------------- API ---------------- */

const fetchAuditionById = async (id) => {
  const res = await api.get(`/auditions/${id}`);
  return res.data;
};

const updateAudition = async ({ id, payload }) => {
  const res = await api.put(`/auditions/${id}`, payload);
  return res.data;
};

/* ---------------- COMPONENT ---------------- */

export default function EditAudition() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [bannerPreview, setBannerPreview] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      type: "THEATRICAL_FILM",
      genderPreference: "ANY",
    },
  });

  /* ---------------- FETCH AUDITION ---------------- */

  const { data, isLoading, isError } = useQuery({
    queryKey: ["audition", id],
    queryFn: () => fetchAuditionById(id),
    enabled: !!id,
  });

  /* ---------------- SET FORM DATA ---------------- */

  useEffect(() => {
    if (data) {
      reset({
        title: data.title || "",
        description: data.description || "",
        location: data.location || "",
        type: data.type || "THEATRICAL_FILM",
        roleType: data.roleType || "",
        language: data.language || "",
        genderPreference: data.genderPreference || "ANY",
        ageGroup: data.ageGroup || "",
        auditionDate: data.auditionDate
          ? data.auditionDate.slice(0, 16)
          : "",
        applicationDeadline: data.applicationDeadline
          ? data.applicationDeadline.slice(0, 16)
          : "",
        maxParticipants: data.maxParticipants || 1,
        organizerName: data.organizerName || "",
        contactEmail: data.contactEmail || "",
        bannerUrl: data.bannerUrl || "",
      });

      if (data.bannerUrl) {
        setBannerPreview(data.bannerUrl);
      }
    }
  }, [data, reset]);

  /* ---------------- BANNER UPLOAD ---------------- */

  const uploadBannerMutation = useMutation({
    mutationFn: async (file) => {
      const formData = new FormData();
      formData.append("file", file);

      const res = await api.post("/media/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return res.data;
    },

    onSuccess: (media) => {
      setValue("bannerUrl", media.url);
      setBannerPreview(media.url);
      toast.success("Banner uploaded successfully");
    },

    onError: () => {
      toast.error("Banner upload failed");
    },
  });

  const handleBannerChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setBannerPreview(URL.createObjectURL(file));
    uploadBannerMutation.mutate(file);
  };

  /* ---------------- UPDATE MUTATION ---------------- */

  const updateMutation = useMutation({
    mutationFn: updateAudition,

    onSuccess: () => {
      toast.success("Audition updated successfully");

      queryClient.invalidateQueries({ queryKey: ["auditions"] });
      queryClient.invalidateQueries({ queryKey: ["audition", id] });

      navigate("/auditions/my");
    },

    onError: (err) => {
      toast.error(
        err?.response?.data?.message || "Update failed"
      );
    },
  });

  const onSubmit = (formData) => {
    updateMutation.mutate({
      id,
      payload: {
        ...formData,
        maxParticipants: Number(formData.maxParticipants),
      },
    });
  };

  /* ---------------- UI STATES ---------------- */

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto p-6 animate-pulse space-y-4">
        <div className="h-10 bg-gray-200 rounded w-1/3"></div>
        <div className="h-96 bg-gray-100 rounded-2xl"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="max-w-6xl mx-auto p-6 text-red-600">
        Failed to load audition
      </div>
    );
  }

  /* ---------------- UI ---------------- */

  return (
    <div className="max-w-6xl mx-auto p-6">

      <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white p-8">
          <h1 className="text-3xl font-bold">Edit Audition</h1>
          <p className="mt-2 text-indigo-100">
            Update casting call details
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-8">

          {/* BANNER */}
          <section>
            <h2 className="text-xl font-semibold mb-4">Audition Banner</h2>

            {bannerPreview && (
              <img
                src={bannerPreview}
                className="w-full h-72 object-cover rounded-xl mb-4"
              />
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handleBannerChange}
              className="w-full border rounded-lg p-3"
            />

            <input type="hidden" {...register("bannerUrl")} />
          </section>

          {/* BASIC INFO */}
          <section>
            <h2 className="text-xl font-semibold mb-4">Basic Information</h2>

            <input
              {...register("title")}
              className="w-full border rounded-lg p-3 mb-2"
              placeholder="Title"
            />
            <p className="text-red-500">{errors.title?.message}</p>

            <textarea
              {...register("description")}
              rows={5}
              className="w-full border rounded-lg p-3 mt-3"
              placeholder="Description"
            />

            <input
              {...register("location")}
              className="w-full border rounded-lg p-3 mt-3"
              placeholder="Location"
            />

            <select
              {...register("type")}
              className="w-full border rounded-lg p-3 mt-3"
            >
              {auditionTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </section>

          {/* SAME STRUCTURE CONTINUES */}
          {/* (Casting Requirements / Schedule / Details remain SAME as Create page) */}

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-semibold"
          >
            {updateMutation.isPending ? "Updating..." : "Update Audition"}
          </button>

        </form>
      </div>
    </div>
  );
}

const auditionTypes = [
  "THEATRICAL_FILM",
  "WEB_SERIES",
  "ADVERTISEMENT",
  "SHORT_FILM",
  "REALITY_SHOW",
  "THEATER_PLAY",
];