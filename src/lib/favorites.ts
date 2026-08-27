export const FAVORITES_KEY = 'tujian.favorites.v1'

export function loadFavorites(storage: Pick<Storage, 'getItem'> = localStorage): string[] {
  try {
    const raw = storage.getItem(FAVORITES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as string[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveFavorites(ids: string[], storage: Pick<Storage, 'setItem'> = localStorage) {
  storage.setItem(FAVORITES_KEY, JSON.stringify(ids))
}

export function toggleFavorite(ids: string[], destinationId: string) {
  return ids.includes(destinationId)
    ? ids.filter((id) => id !== destinationId)
    : [destinationId, ...ids]
}
