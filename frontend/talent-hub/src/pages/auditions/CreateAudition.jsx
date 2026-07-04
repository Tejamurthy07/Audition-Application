import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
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

  applicationDeadline: z.string().min(
    1,
    "Application deadline is required"
  ),

  maxParticipants: z.coerce.number().min(
    1,
    "Minimum 1 participant required"
  ),

  organizerName: z.string().optional(),

  contactEmail: z
    .string()
    .email("Invalid email")
    .optional()
    .or(z.literal("")),

  bannerUrl: z.string().optional(),
});

/* ---------------- TYPES ---------------- */

const auditionTypes = [
  "THEATRICAL_FILM",
  "WEB_SERIES",
  "ADVERTISEMENT",
  "SHORT_FILM",
  "REALITY_SHOW",
  "THEATER_PLAY",
];

export default function CreateAudition() {
  const navigate = useNavigate();

  const [bannerPreview, setBannerPreview] =
    useState("");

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

  /* ---------------- BANNER UPLOAD ---------------- */

  const uploadBannerMutation = useMutation({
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
      setValue("bannerUrl", media.url);

      toast.success(
        "Banner uploaded successfully"
      );
    },

    onError: () => {
      toast.error(
        "Banner upload failed"
      );
    },
  });

  /* ---------------- CREATE AUDITION ---------------- */

  const createMutation = useMutation({
    mutationFn: async (data) => {
      const payload = {
        ...data,

        maxParticipants:
          Number(data.maxParticipants),
      };

      const res = await api.post(
        "/auditions",
        payload
      );

      return res.data;
    },

    onSuccess: () => {
      toast.success(
        "Audition created successfully"
      );

      reset();

      navigate("/auditions/my");
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create audition"
      );
    },
  });

  const onSubmit = (data) => {
    createMutation.mutate(data);
  };

  const handleBannerChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setBannerPreview(
      URL.createObjectURL(file)
    );

    uploadBannerMutation.mutate(file);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">

      <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

        {/* HEADER */}

        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8">

          <h1 className="text-3xl font-bold">
            Create Audition
          </h1>

          <p className="mt-2 text-blue-100">
            Publish a casting call and
            start receiving applications
          </p>

        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="p-8 space-y-8"
        >

          {/* BANNER */}

          <section>

            <h2 className="text-xl font-semibold mb-4">
              Audition Banner
            </h2>

            {bannerPreview && (
              <img
                src={bannerPreview}
                alt="Banner Preview"
                className="
                  w-full
                  h-72
                  rounded-xl
                  object-cover
                  mb-4
                "
              />
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handleBannerChange}
              className="
                w-full
                border
                rounded-lg
                p-3
              "
            />

            <input
              type="hidden"
              {...register("bannerUrl")}
            />

          </section>

          {/* BASIC INFO */}

          <section>

            <h2 className="text-xl font-semibold mb-4">
              Basic Information
            </h2>

            <div className="space-y-4">

              <div>
                <label>Title</label>

                <input
                  {...register("title")}
                  className="w-full border rounded-lg p-3 mt-1"
                />

                <p className="text-red-500 text-sm">
                  {errors.title?.message}
                </p>
              </div>

              <div>
                <label>Description</label>

                <textarea
                  rows={5}
                  {...register(
                    "description"
                  )}
                  className="w-full border rounded-lg p-3 mt-1"
                />
              </div>

              <div>
                <label>Location</label>

                <input
                  {...register("location")}
                  className="w-full border rounded-lg p-3 mt-1"
                />
              </div>

              <div>
                <label>Audition Type</label>

                <select
                  {...register("type")}
                  className="w-full border rounded-lg p-3 mt-1"
                >
                  {auditionTypes.map(
                    (type) => (
                      <option
                        key={type}
                        value={type}
                      >
                        {type}
                      </option>
                    )
                  )}
                </select>
              </div>

            </div>

          </section>

          {/* CASTING REQUIREMENTS */}

          <section>

            <h2 className="text-xl font-semibold mb-4">
              Casting Requirements
            </h2>

            <div className="grid md:grid-cols-2 gap-4">

              <div>
                <label>Role Type</label>

                <input
                  {...register("roleType")}
                  className="w-full border rounded-lg p-3 mt-1"
                  placeholder="Lead Actor"
                />
              </div>

              <div>
                <label>Language</label>

                <input
                  {...register("language")}
                  className="w-full border rounded-lg p-3 mt-1"
                  placeholder="Telugu"
                />
              </div>

              <div>
                <label>
                  Gender Preference
                </label>

                <select
                  {...register(
                    "genderPreference"
                  )}
                  className="w-full border rounded-lg p-3 mt-1"
                >
                  <option value="ANY">
                    Any
                  </option>

                  <option value="MALE">
                    Male
                  </option>

                  <option value="FEMALE">
                    Female
                  </option>
                </select>
              </div>

              <div>
                <label>Age Group</label>

                <input
                  {...register(
                    "ageGroup"
                  )}
                  className="w-full border rounded-lg p-3 mt-1"
                  placeholder="20-30"
                />
              </div>

            </div>

          </section>

          {/* SCHEDULE */}

          <section>

            <h2 className="text-xl font-semibold mb-4">
              Schedule
            </h2>

            <div className="grid md:grid-cols-2 gap-4">

              <div>
                <label>
                  Audition Date
                </label>

                <input
                  type="datetime-local"
                  {...register(
                    "auditionDate"
                  )}
                  className="w-full border rounded-lg p-3 mt-1"
                />

                <p className="text-red-500 text-sm">
                  {
                    errors
                      .auditionDate
                      ?.message
                  }
                </p>
              </div>

              <div>
                <label>
                  Application Deadline
                </label>

                <input
                  type="datetime-local"
                  {...register(
                    "applicationDeadline"
                  )}
                  className="w-full border rounded-lg p-3 mt-1"
                />

                <p className="text-red-500 text-sm">
                  {
                    errors
                      .applicationDeadline
                      ?.message
                  }
                </p>
              </div>

            </div>

          </section>

          {/* DETAILS */}

          <section>

            <h2 className="text-xl font-semibold mb-4">
              Additional Details
            </h2>

            <div className="grid md:grid-cols-2 gap-4">

              <div>
                <label>
                  Max Participants
                </label>

                <input
                  type="number"
                  {...register(
                    "maxParticipants"
                  )}
                  className="w-full border rounded-lg p-3 mt-1"
                />
              </div>

              <div>
                <label>
                  Organizer Name
                </label>

                <input
                  {...register(
                    "organizerName"
                  )}
                  className="w-full border rounded-lg p-3 mt-1"
                />
              </div>

              <div className="md:col-span-2">
                <label>
                  Contact Email
                </label>

                <input
                  type="email"
                  {...register(
                    "contactEmail"
                  )}
                  className="w-full border rounded-lg p-3 mt-1"
                />
              </div>

            </div>

          </section>

          {/* SUBMIT */}

          <button
            type="submit"
            disabled={
              createMutation.isPending
            }
            className="
              w-full
              bg-blue-600
              hover:bg-blue-700
              text-white
              py-4
              rounded-xl
              font-semibold
              transition
            "
          >
            {createMutation.isPending
              ? "Creating Audition..."
              : "Create Audition"}
          </button>

        </form>

      </div>

    </div>
  );
}