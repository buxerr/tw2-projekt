const BUTTON_CLASSES =
  'rounded-md border border-gray-300 px-3 py-1 text-sm hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent'

function Pagination({ page, totalPages, onPageChange }) {
  return (
    <nav aria-label="Stranice popisa" className="flex items-center gap-2">
      <button
        type="button"
        className={BUTTON_CLASSES}
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
      >
        Prethodna
      </button>
      <span className="text-sm text-gray-700" aria-live="polite">
        Stranica {page} od {totalPages}
      </span>
      <button
        type="button"
        className={BUTTON_CLASSES}
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
      >
        Sljedeća
      </button>
    </nav>
  )
}

export default Pagination
