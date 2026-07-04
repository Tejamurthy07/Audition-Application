import { useForm } from "react-hook-form";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useState } from "react";

import api from "../../api/axios";
import Loader from "../../components/Loader";

export default function ApplyAudition() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [videoFile, setVideoFile] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  /* ---------------- AUDITION ---------------- */

  const { data: audition, isLoading: auditionLoading } = useQuery({
    queryKey: ["audition", id],
    queryFn: async () => {
      const res = await api.get(`/auditions/${id}`);
      return res.data;
    },
  });

  /* ---------------- APPLICATION CHECK ---------------- */

  const { data: applications, isLoading: appsLoading } = useQuery({
    queryKey: ["my-applications"],
    queryFn: async () => {
      const res = await api.get("/applications/my?size=100");
      return res.data;
    },
  });

  const alreadyApplied =
    applications?.content?.some((app) => app.auditionId === Number(id)) || false;

  /* ---------------- VIDEO UPLOAD ---------------- */

  const uploadVideo = async () => {
    if (!videoFile) return null;

    const formData = new FormData();
    formData.append("file", videoFile);

    const res = await api.post("/media/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    console.log("MEDIA RESPONSE:", res.data);

    // ✅ FIX: backend returns "url"
    return res.data.url;
  };

  /* ---------------- APPLY ---------------- */

  const applyMutation = useMutation({
    mutationFn: async (payload) => {
      const res = await api.post("/applications", payload);
      return res.data;
    },

    onSuccess: () => {
      toast.success("Application submitted successfully");
      navigate("/applications/my");
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "Failed to submit application"
      );
    },
  });

  const onSubmit = async (data) => {
    try {
      let videoUrl = null;

      // STEP 1: upload video if selected
      if (videoFile) {
        videoUrl = await uploadVideo();
      }

      console.log("FINAL VIDEO URL:", videoUrl);

      // STEP 2: submit application
      applyMutation.mutate({
        auditionId: Number(id),
        coverLetter: data.coverLetter.trim(),
        videoUrl: videoUrl, // IMPORTANT
      });
    } catch (err) {
      toast.error("Video upload failed");
    }
  };

  const coverLetterLength = watch("coverLetter")?.length || 0;

  if (auditionLoading || appsLoading) {
    return <Loader text="Loading audition..." />;
  }

  return (
    <div className="max-w-4xl mx-auto">

      {/* HEADER */}
      <div className="bg-white rounded-2xl shadow p-8 mb-6">
        <h1 className="text-3xl font-bold mb-2">
          Apply For Audition
        </h1>
        <p className="text-slate-500">
          Submit your application with cover letter and optional video.
        </p>
      </div>

      {/* AUDITION DETAILS */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h2 className="text-xl font-semibold mb-3">Audition Details</h2>

        <p><b>Title:</b> {audition?.title}</p>
        <p><b>Type:</b> {audition?.auditionType}</p>
        <p><b>Status:</b> {audition?.status}</p>
      </div>

      {/* ALREADY APPLIED */}
      {alreadyApplied && (
        <div className="bg-green-50 border border-green-200 p-4 rounded-xl mb-6">
          You have already applied for this audition.
        </div>
      )}

      {/* FORM */}
      {!alreadyApplied && (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white p-6 rounded-2xl shadow"
        >

          {/* COVER LETTER */}
          <textarea
            rows={6}
            maxLength={2000}
            {...register("coverLetter", {
              required: "Cover letter is required",
              minLength: {
                value: 50,
                message: "Minimum 50 characters required",
              },
            })}
            className="w-full border p-4 rounded-xl"
            placeholder="Write your cover letter..."
          />

          {errors.coverLetter && (
            <p className="text-red-500 text-sm mt-1">
              {errors.coverLetter.message}
            </p>
          )}

          {/* VIDEO UPLOAD */}
          <div className="mt-5">
            <label className="font-semibold">
              Upload Audition Video (Optional)
            </label>

            <input
              type="file"
              accept="video/*"
              onChange={(e) => setVideoFile(e.target.files[0])}
              className="mt-2 block w-full"
            />

            {videoFile && (
              <p className="text-green-600 text-sm mt-1">
                Selected: {videoFile.name}
              </p>
            )}
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={applyMutation.isPending}
            className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl"
          >
            {applyMutation.isPending ? "Submitting..." : "Submit Application"}
          </button>

        </form>
      )}
    </div>
  );
}