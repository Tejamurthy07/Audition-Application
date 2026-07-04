import React, { useState } from "react";
import { useParams } from "react-router-dom";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "react-toastify";

import api from "../../api/axios";
import Loader from "../../components/Loader";

export default function AuditionDetails() {
  const { id } = useParams();
  const queryClient = useQueryClient();

  const role = localStorage.getItem("role");

  const [coverLetter, setCoverLetter] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  /* ---------------- FETCH AUDITION ---------------- */
  const { data: audition, isLoading, isError } = useQuery({
    queryKey: ["audition", id],
    queryFn: async () => {
      const res = await api.get(`/auditions/${id}`);
      return res.data;
    },
  });

  /* ---------------- VIDEO PREVIEW ---------------- */
  const handleVideoSelect = (file) => {
    setVideoFile(file);

    if (file) {
      const url = URL.createObjectURL(file);
      setVideoPreview(url);
    } else {
      setVideoPreview(null);
    }
  };

  /* ---------------- UPLOAD VIDEO ---------------- */
  const uploadVideo = async () => {
    if (!videoFile) return null;

    setUploading(true);

    const formData = new FormData();
    formData.append("file", videoFile);

    const res = await api.post("/media/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    setUploading(false);

    return res.data?.url || null;
  };

  /* ---------------- APPLY ---------------- */
  const applyMutation = useMutation({
    mutationFn: async (payload) => {
      return api.post("/applications", payload);
    },

    onSuccess: () => {
      toast.success("Application submitted successfully");

      setCoverLetter("");
      setVideoFile(null);
      setVideoPreview(null);

      queryClient.invalidateQueries({
        queryKey: ["my-applications"],
      });
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to apply"
      );
    },
  });

  /* ---------------- APPLY HANDLER ---------------- */
  const handleApply = async () => {
    try {
      let videoUrl = null;

      if (videoFile) {
        videoUrl = await uploadVideo();
      }

      applyMutation.mutate({
        auditionId: Number(id),
        coverLetter: coverLetter.trim(),
        videoUrl,
      });
    } catch (err) {
      setUploading(false);
      toast.error("Video upload failed");
    }
  };

  if (isLoading) return <Loader />;

  if (isError) {
    return (
      <div className="text-center text-red-500 py-10">
        Failed to load audition details
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">

      {/* HEADER CARD */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h1 className="text-3xl font-bold text-slate-800">
          {audition.title}
        </h1>

        <p className="text-slate-500 mt-1">
          {audition.type} • {audition.status}
        </p>

        <p className="mt-4 text-slate-700">
          {audition.description}
        </p>
      </div>

      {/* DETAILS CARD */}
      <div className="bg-white rounded-2xl shadow p-6 grid md:grid-cols-2 gap-6 text-sm">
        <div className="space-y-2">
          <p><b>Location:</b> {audition.location}</p>
          <p><b>Organizer:</b> {audition.organizerName}</p>
          <p><b>Email:</b> {audition.contactEmail}</p>
        </div>

        <div className="space-y-2">
          <p>
            <b>Date:</b>{" "}
            {new Date(audition.auditionDate).toLocaleString()}
          </p>
          <p>
            <b>Deadline:</b>{" "}
            {new Date(audition.applicationDeadline).toLocaleString()}
          </p>
        </div>
      </div>

      {/* APPLY SECTION */}
      {role === "TALENT" && audition.status === "OPEN" && (
        <div className="bg-white rounded-2xl shadow p-6 space-y-6">

          {/* TITLE */}
          <div>
            <h2 className="text-xl font-semibold">
              Apply for this Audition
            </h2>
            <p className="text-sm text-slate-500">
              Submit cover letter and optional video
            </p>
          </div>

          {/* COVER LETTER */}
          <div>
            <label className="text-sm font-medium">
              Cover Letter
            </label>

            <textarea
              rows={6}
              value={coverLetter}
              onChange={(e) =>
                setCoverLetter(e.target.value)
              }
              placeholder="Write your experience, skills and motivation..."
              className="w-full mt-2 border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <p className="text-xs text-slate-500 text-right">
              {coverLetter.length}/2000
            </p>
          </div>

          {/* VIDEO UPLOAD */}
          <div>
            <label className="text-sm font-medium">
              Upload Video (Optional)
            </label>

            <div className="mt-2 border-2 border-dashed rounded-xl p-5 bg-slate-50 text-center">
              <input
                type="file"
                accept="video/*"
                onChange={(e) =>
                  handleVideoSelect(e.target.files[0])
                }
                className="hidden"
                id="videoUpload"
              />

              <label
                htmlFor="videoUpload"
                className="cursor-pointer text-sm text-slate-600"
              >
                Click to upload video
              </label>

              {videoFile && (
                <div className="mt-4 text-left space-y-2">
                  <p className="text-sm font-medium">
                    {videoFile.name}
                  </p>

                  <p className="text-xs text-slate-500">
                    {(videoFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setVideoFile(null);
                      setVideoPreview(null);
                    }}
                    className="text-red-500 text-sm"
                  >
                    Remove
                  </button>
                </div>
              )}

              {/* VIDEO PREVIEW */}
              {videoPreview && (
                <video
                  src={videoPreview}
                  controls
                  className="mt-4 w-full rounded-lg"
                />
              )}
            </div>
          </div>

          {/* UPLOAD STATUS */}
          {uploading && (
            <div className="text-blue-600 text-sm">
              Uploading video...
            </div>
          )}

          {/* BUTTON */}
          <button
            onClick={handleApply}
            disabled={
              applyMutation.isPending ||
              !coverLetter.trim() ||
              uploading
            }
            className={`w-full py-3 rounded-xl font-semibold text-white transition ${
              applyMutation.isPending ||
              !coverLetter.trim() ||
              uploading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95"
            }`}
          >
            {applyMutation.isPending
              ? "Applying..."
              : uploading
              ? "Uploading Video..."
              : "Submit Application"}
          </button>
        </div>
      )}
    </div>
  );
}