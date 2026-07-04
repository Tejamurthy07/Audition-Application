import React, { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import api from "../../api/axios";
import EmptyState from "../../components/EmptyState";

import AuditionCard from "../../components/audition/AuditionCard";
import AuditionFilters from "../../components/audition/AuditionFilters";

/* ---------------- API LAYER ---------------- */
const fetchAuditions = async ({ page, filters }) => {
  let url = `/auditions?page=${page}&size=9`;

  if (filters.keyword?.trim()) {
    url = `/auditions/search?keyword=${encodeURIComponent(
      filters.keyword
    )}&page=${page}&size=9`;
  } else if (filters.type) {
    url = `/auditions/type/${filters.type}?page=${page}&size=9`;
  } else if (filters.status) {
    url = `/auditions/status/${filters.status}?page=${page}&size=9`;
  }

  const res = await api.get(url);
  return res.data;
};

export default function Auditions() {
  const [page, setPage] = useState(0);

  const [filters, setFilters] = useState({
    keyword: "",
    type: "",
    status: "",
  });

  const queryKey = useMemo(
    () => [
      "auditions",
      page,
      filters.keyword,
      filters.type,
      filters.status,
    ],
    [page, filters]
  );

  const { data, isLoading, isError } = useQuery({
    queryKey,
    queryFn: () => fetchAuditions({ page, filters }),
    keepPreviousData: true,
  });

  const updateFilters = (newFilters) => {
    setFilters(newFilters);
    setPage(0);
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-6 animate-pulse">
        <div className="h-10 w-1/3 bg-gray-200 rounded" />

        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-40 bg-gray-200 rounded-xl"
            />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center text-red-500 text-lg">
        Failed to load auditions
      </div>
    );
  }

  const auditions = data?.content || [];

  return (
    <div className="space-y-6 p-6">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold">
          Auditions
        </h1>

        <p className="text-gray-500 mt-1">
          Browse all available auditions
        </p>
      </div>

      {/* FILTERS */}
      <AuditionFilters
        keyword={filters.keyword}
        setKeyword={(value) =>
          updateFilters({
            ...filters,
            keyword: value,
          })
        }
        status={filters.status}
        setStatus={(value) =>
          updateFilters({
            ...filters,
            status: value,
          })
        }
        type={filters.type}
        setType={(value) =>
          updateFilters({
            ...filters,
            type: value,
          })
        }
      />

      {/* EMPTY */}
      {auditions.length === 0 && (
        <EmptyState
          title="No Auditions Found"
          description="Try changing filters or search keyword"
        />
      )}

      {/* GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {auditions.map((audition) => (
          <AuditionCard
            key={audition.id}
            audition={audition}
          />
        ))}
      </div>

      {/* PAGINATION */}
      {data?.totalPages > 1 && (
        <div className="flex justify-center gap-3 pt-6">
          <button
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
            className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          >
            Previous
          </button>

          <span className="px-4 py-2 font-medium">
            Page {page + 1} of {data.totalPages}
          </span>

          <button
            disabled={page + 1 >= data.totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}