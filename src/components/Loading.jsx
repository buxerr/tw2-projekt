function Loading({ text = 'Učitavanje…' }) {
  return (
    <div className="flex items-center gap-2 py-3 text-gray-600" role="status">
      <span
        className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        aria-hidden="true"
      ></span>
      <span>{text}</span>
    </div>
  )
}

export default Loading
