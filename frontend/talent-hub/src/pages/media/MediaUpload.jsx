import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import api from "../../api/axios";

/* ---------------- API ---------------- */
const uploadMedia = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await api.post("/media/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
};

const deleteMedia = async (publicId) => {
  await api.delete(`/media/${publicId}`);
};

export default function MediaUpload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadedMedia, setUploadedMedia] = useState(null);

  /* ---------------- UPLOAD MUTATION ---------------- */
  const uploadMutation = useMutation({
    mutationFn: uploadMedia,

    onSuccess: (data) => {
      setUploadedMedia(data);
      toast.success("File uploaded successfully");
      setSelectedFile(null);
    },

    onError: (err) => {
      toast.error(
        err?.response?.data || "Upload failed"
      );
    },
  });

  /* ---------------- DELETE MUTATION ---------------- */
  const deleteMutation = useMutation({
    mutationFn: deleteMedia,

    onSuccess: () => {
      setUploadedMedia(null);
      toast.success("File deleted");
    },

    onError: () => {
      toast.error("Delete failed");
    },
  });

  /* ---------------- VALIDATION ---------------- */
  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "video/mp4",
      "application/pdf",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Unsupported file type");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("File must be under 10MB");
      return;
    }

    setSelectedFile(file);
  };

  const handleUpload = () => {
    if (!selectedFile) {
      toast.warning("Please select a file");
      return;
    }

    uploadMutation.mutate(selectedFile);
  };

  const handleDelete = () => {
    if (!uploadedMedia?.publicId) return;

    deleteMutation.mutate(uploadedMedia.publicId);
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="max-w-4xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6">
        Media Upload
      </h1>

      {/* UPLOAD BOX */}
      <div className="bg-white rounded-xl shadow p-6">

        <input
          type="file"
          onChange={handleFileChange}
          className="w-full border rounded-lg p-3"
        />

        <button
          onClick={handleUpload}
          disabled={uploadMutation.isPending}
          className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg disabled:opacity-50"
        >
          {uploadMutation.isPending
            ? "Uploading..."
            : "Upload"}
        </button>
      </div>

      {/* RESULT */}
      {uploadedMedia && (
        <div className="bg-white shadow rounded-xl p-6 mt-6">

          <h2 className="text-xl font-semibold mb-4">
            Uploaded File
          </h2>

          <div className="space-y-2 text-sm">

            <p><strong>Name:</strong> {uploadedMedia.fileName}</p>
            <p><strong>Type:</strong> {uploadedMedia.fileType}</p>

            <p>
              <strong>Size:</strong>{" "}
              {(uploadedMedia.fileSize / 1024).toFixed(2)} KB
            </p>

            <a
              href={uploadedMedia.url}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline"
            >
              View File
            </a>

          </div>

          {/* IMAGE PREVIEW */}
          {uploadedMedia.fileType?.startsWith("image") && (
            <img
              src={uploadedMedia.url}
              alt="Uploaded"
              className="mt-5 w-full max-h-96 object-cover rounded-lg"
            />
          )}

          {/* DELETE */}
          <button
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
            className="mt-5 bg-red-600 text-white px-5 py-2 rounded-lg disabled:opacity-50"
          >
            {deleteMutation.isPending
              ? "Deleting..."
              : "Delete File"}
          </button>

        </div>
      )}
    </div>
  );
}