export default function Pagination({
  page,
  totalPages,
  onPageChange,
}) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex justify-center items-center gap-2 mt-8">
      
      <button
        disabled={page === 0}
        onClick={() =>
          onPageChange(page - 1)
        }
        className="
          px-4 py-2
          border
          rounded-lg
          disabled:opacity-50
        "
      >
        Previous
      </button>

      {Array.from(
        { length: totalPages },
        (_, index) => (
          <button
            key={index}
            onClick={() =>
              onPageChange(index)
            }
            className={`
              px-4 py-2
              rounded-lg
              border
              ${
                page === index
                  ? "bg-blue-600 text-white"
                  : "bg-white"
              }
            `}
          >
            {index + 1}
          </button>
        )
      )}

      <button
        disabled={page + 1 === totalPages}
        onClick={() =>
          onPageChange(page + 1)
        }
        className="
          px-4 py-2
          border
          rounded-lg
          disabled:opacity-50
        "
      >
        Next
      </button>
    </div>
  );
}