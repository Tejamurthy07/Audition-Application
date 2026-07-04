import { useForm } from "react-hook-form";

export default function AuditionForm({
  defaultValues = {},
  onSubmit,
  loading,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues,
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-6 rounded-2xl shadow space-y-5"
    >

      {/* TITLE */}
      <div>
        <label className="font-medium">Title</label>
        <input
          {...register("title", { required: "Title is required" })}
          className="w-full border rounded-lg p-3 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <p className="text-red-500 text-sm">
          {errors.title?.message}
        </p>
      </div>

      {/* DESCRIPTION */}
      <div>
        <label className="font-medium">Description</label>
        <textarea
          rows={4}
          {...register("description", {
            required: "Description is required",
          })}
          className="w-full border rounded-lg p-3 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <p className="text-red-500 text-sm">
          {errors.description?.message}
        </p>
      </div>

      {/* LOCATION */}
      <div>
        <label className="font-medium">Location</label>
        <input
          {...register("location", {
            required: "Location is required",
          })}
          className="w-full border rounded-lg p-3 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <p className="text-red-500 text-sm">
          {errors.location?.message}
        </p>
      </div>

      {/* DATES */}
      <div className="grid md:grid-cols-2 gap-4">

        <div>
          <label>Audition Date</label>
          <input
            type="datetime-local"
            {...register("auditionDate", {
              required: "Audition date required",
            })}
            className="w-full border rounded-lg p-3 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <p className="text-red-500 text-sm">
            {errors.auditionDate?.message}
          </p>
        </div>

        <div>
          <label>Application Deadline</label>
          <input
            type="datetime-local"
            {...register("applicationDeadline", {
              required: "Deadline required",
            })}
            className="w-full border rounded-lg p-3 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <p className="text-red-500 text-sm">
            {errors.applicationDeadline?.message}
          </p>
        </div>

      </div>

      {/* MAX PARTICIPANTS */}
      <div>
        <label>Max Participants</label>
        <input
          type="number"
          {...register("maxParticipants", {
            required: true,
            min: { value: 1, message: "Must be at least 1" },
          })}
          className="w-full border rounded-lg p-3 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <p className="text-red-500 text-sm">
          {errors.maxParticipants?.message}
        </p>
      </div>

      {/* TYPE */}
      <div>
        <label>Audition Type</label>
        <select
          {...register("auditionType", {
            required: "Select type",
          })}
          className="w-full border rounded-lg p-3 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="">Select Type</option>
          <option value="THEATRICAL_FILM">THEATRICAL_FILM</option>
          <option value="WEB_SERIES">WEB_SERIES</option>
          <option value="ADVERTISEMENT">ADVERTISEMENT</option>
          <option value="SHORT_FILM">SHORT_FILM</option>
          <option value="REALITY_SHOW">REALITY_SHOW</option>
          <option value="THEATER_PLAY">THEATER_PLAY</option>
        </select>
        <p className="text-red-500 text-sm">
          {errors.auditionType?.message}
        </p>
      </div>

      {/* ORGANIZER */}
      <div>
        <label>Organizer Name</label>
        <input
          {...register("organizerName", {
            required: "Organizer required",
          })}
          className="w-full border rounded-lg p-3 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <p className="text-red-500 text-sm">
          {errors.organizerName?.message}
        </p>
      </div>

      {/* EMAIL */}
      <div>
        <label>Contact Email</label>
        <input
          type="email"
          {...register("contactEmail", {
            required: "Email required",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Invalid email",
            },
          })}
          className="w-full border rounded-lg p-3 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <p className="text-red-500 text-sm">
          {errors.contactEmail?.message}
        </p>
      </div>

      {/* BUTTON */}
      <button
        type="submit"
        disabled={loading}
        className={`w-full py-3 rounded-lg text-white transition ${
          loading
            ? "bg-gray-400"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {loading ? "Submitting..." : "Save Audition"}
      </button>
    </form>
  );
}