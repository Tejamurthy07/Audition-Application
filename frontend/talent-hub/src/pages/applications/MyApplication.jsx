import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

const fetchMyApplications = async () => {
  const response = await api.get("/applications/my");
  return response.data;
};

const getStatusStyles = (status) => {
  switch (status) {
    case "APPLIED":
      return "bg-blue-100 text-blue-700";

    case "PENDING":
      return "bg-yellow-100 text-yellow-700";

    case "SHORTLISTED":
      return "bg-purple-100 text-purple-700";

    case "APPROVED":
      return "bg-green-100 text-green-700";

    case "REJECTED":
      return "bg-red-100 text-red-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
};

export default function MyApplications() {
  const navigate = useNavigate();

  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["my-applications"],
    queryFn: fetchMyApplications,
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="h-10 w-60 bg-gray-200 rounded animate-pulse mb-6" />

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="bg-gray-200 h-28 rounded-2xl animate-pulse"
            />
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-5">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="bg-gray-200 h-72 rounded-2xl animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl">
          {error?.response?.data?.message ||
            "Failed to load applications"}
        </div>
      </div>
    );
  }

  const applications = data?.content || [];

  const stats = {
    total: applications.length,
    pending: applications.filter(
      (app) => app.status === "PENDING"
    ).length,

    shortlisted: applications.filter(
      (app) => app.status === "SHORTLISTED"
    ).length,

    approved: applications.filter(
      (app) => app.status === "APPROVED"
    ).length,
  };

  if (applications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="text-8xl mb-4">🎭</div>

        <h2 className="text-3xl font-bold text-slate-800">
          No Applications Yet
        </h2>

        <p className="text-slate-500 mt-3 text-center max-w-md">
          You haven't applied to any auditions yet.
          Explore available auditions and submit
          your application.
        </p>

        <button
          onClick={() => navigate("/auditions")}
          className="
            mt-6
            bg-slate-900
            text-white
            px-6
            py-3
            rounded-xl
            hover:bg-slate-800
          "
        >
          Browse Auditions
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">

      {/* HEADER */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            My Applications
          </h1>

          <p className="text-slate-500 mt-1">
            Track all your audition applications.
          </p>
        </div>

        <div className="mt-4 md:mt-0">
          <span className="bg-slate-100 px-4 py-2 rounded-xl text-sm font-medium">
            Total Applications: {data?.totalElements}
          </span>
        </div>
      </div>

      {/* STATS */}

     <div className="grid md:grid-cols-4 gap-5 mb-10">

  {/* TOTAL */}

  <div className="bg-blue-600 rounded-2xl p-5 shadow-lg text-white">
    <p className="text-blue-100 text-sm">
      Total Applications
    </p>

    <h2 className="text-4xl font-bold mt-2">
      {stats.total}
    </h2>
  </div>

  {/* PENDING */}

  <div className="bg-yellow-500 rounded-2xl p-5 shadow-lg text-white">
    <p className="text-yellow-100 text-sm">
      Pending
    </p>

    <h2 className="text-4xl font-bold mt-2">
      {stats.pending}
    </h2>
  </div>

  {/* SHORTLISTED */}

  <div className="bg-purple-600 rounded-2xl p-5 shadow-lg text-white">
    <p className="text-purple-100 text-sm">
      Shortlisted
    </p>

    <h2 className="text-4xl font-bold mt-2">
      {stats.shortlisted}
    </h2>
  </div>

  {/* APPROVED */}

  <div className="bg-green-600 rounded-2xl p-5 shadow-lg text-white">
    <p className="text-green-100 text-sm">
      Approved
    </p>

    <h2 className="text-4xl font-bold mt-2">
      {stats.approved}
    </h2>
  </div>

</div>
      {/* APPLICATIONS */}

      <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">

        {applications.map((app) => (
          <div
            key={app.id}
            className="
              bg-white
              rounded-3xl
              border
              overflow-hidden
              shadow-sm
              hover:shadow-lg
              transition-all
              duration-300
            "
          >

            {/* IMAGE */}

            <div className="h-44 bg-gradient-to-r from-slate-800 to-slate-900 flex items-center justify-center">
              <span className="text-6xl">
                🎬
              </span>
            </div>

            {/* CONTENT */}

            <div className="p-6">

              <div className="flex items-start justify-between gap-3">

                <h2 className="font-bold text-lg text-slate-800">
                  {app.auditionTitle ||
                    "Audition Opportunity"}
                </h2>

                <span
                  className={`
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold
                    whitespace-nowrap
                    ${getStatusStyles(app.status)}
                  `}
                >
                  {app.status}
                </span>

              </div>

              <div className="mt-5 space-y-2 text-sm">

                <div className="flex justify-between">
                  <span className="text-slate-500">
                    Application ID
                  </span>

                  <span className="font-medium">
                    #{app.id}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">
                    Audition ID
                  </span>

                  <span className="font-medium">
                    #{app.auditionId}
                  </span>
                </div>

                {app.createdAt && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">
                      Applied On
                    </span>

                    <span className="font-medium">
                      {new Date(
                        app.createdAt
                      ).toLocaleDateString()}
                    </span>
                  </div>
                )}

              </div>

              <button
                onClick={() =>
                  navigate(
                    `/auditions/${app.auditionId}`
                  )
                }
                className="
                  mt-6
                  w-full
                  bg-slate-900
                  text-white
                  py-3
                  rounded-xl
                  font-medium
                  hover:bg-slate-800
                  transition
                "
              >
                View Audition
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}