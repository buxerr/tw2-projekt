export const PAGE_SIZES = [10, 20, 50]

// Vraća zapise jedne stranice. Stranica izvan raspona svodi se na prvu ili zadnju,
// pa popis ne ostane prazan kad pretraga smanji broj stranica.
export function paginate(items, page, perPage) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const currentPage = Math.min(Math.max(1, page), totalPages)
  const start = (currentPage - 1) * perPage
  return { items: items.slice(start, start + perPage), page: currentPage, totalPages }
}
