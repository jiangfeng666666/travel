import { useCallback, useSyncExternalStore } from 'react'
import { loadFavorites, saveFavorites, toggleFavorite } from './lib/favorites'
import {
  deleteTrip as removeFromList,
  loadTrips,
  saveTrips,
  upsertTrip,
  type Trip,
} from './lib/trips'

let trips = loadTrips()
let favorites = loadFavorites()
const listeners = new Set<() => void>()

function emit() {
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getTrips() {
  return trips
}

function getFavorites() {
  return favorites
}

export function useTrips() {
  const list = useSyncExternalStore(subscribe, getTrips, getTrips)

  const save = useCallback((next: Trip) => {
    trips = upsertTrip(trips, next)
    saveTrips(trips)
    emit()
    return next
  }, [])

  const remove = useCallback((id: string) => {
    trips = removeFromList(trips, id)
    saveTrips(trips)
    emit()
  }, [])

  return { trips: list, save, remove }
}

export function useFavorites() {
  const ids = useSyncExternalStore(subscribe, getFavorites, getFavorites)

  const toggle = useCallback((destinationId: string) => {
    favorites = toggleFavorite(favorites, destinationId)
    saveFavorites(favorites)
    emit()
  }, [])

  return { ids, toggle, has: (id: string) => ids.includes(id) }
}
