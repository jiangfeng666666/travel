import { categoryLabel, getDestination, type Place, type PlaceCategory } from '../data/destinations'

export type TripItem = {
  id: string
  placeId?: string
  title: string
  category: PlaceCategory
  day: number
  durationHours: number
  note: string
}

export type Trip = {
  id: string
  name: string
  destinationId: string
  startDate: string
  days: number
  items: TripItem[]
  createdAt: string
}

export const TRIPS_KEY = 'tujian.trips.v1'

export function createTripId() {
  return `trip-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
}

export function createItemId() {
  return `item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
}

export function createTrip(input: {
  destinationId: string
  name?: string
  startDate: string
  days: number
}): Trip {
  const destination = getDestination(input.destinationId)
  if (!destination) {
    throw new Error('找不到目的地')
  }
  const days = Math.min(14, Math.max(1, Math.round(input.days)))
  return {
    id: createTripId(),
    name: input.name?.trim() || `${destination.name}${days}日`,
    destinationId: destination.id,
    startDate: input.startDate,
    days,
    items: [],
    createdAt: new Date().toISOString(),
  }
}

export function addPlaceToDay(trip: Trip, place: Place, day: number): Trip {
  const safeDay = Math.min(trip.days, Math.max(1, day))
  if (trip.items.some((item) => item.placeId === place.id && item.day === safeDay)) {
    return trip
  }
  const item: TripItem = {
    id: createItemId(),
    placeId: place.id,
    title: place.name,
    category: place.category,
    day: safeDay,
    durationHours: place.durationHours,
    note: place.note,
  }
  return { ...trip, items: [...trip.items, item] }
}

export function addCustomItem(
  trip: Trip,
  input: { title: string; category: PlaceCategory; day: number; note?: string },
): Trip {
  const title = input.title.trim()
  if (!title) return trip
  const item: TripItem = {
    id: createItemId(),
    title,
    category: input.category,
    day: Math.min(trip.days, Math.max(1, input.day)),
    durationHours: 1,
    note: input.note?.trim() || '',
  }
  return { ...trip, items: [...trip.items, item] }
}

export function removeItem(trip: Trip, itemId: string): Trip {
  return { ...trip, items: trip.items.filter((item) => item.id !== itemId) }
}

export function moveItem(trip: Trip, itemId: string, day: number): Trip {
  const safeDay = Math.min(trip.days, Math.max(1, day))
  return {
    ...trip,
    items: trip.items.map((item) => (item.id === itemId ? { ...item, day: safeDay } : item)),
  }
}

export function itemsForDay(trip: Trip, day: number) {
  return trip.items.filter((item) => item.day === day)
}

export function dayHours(trip: Trip, day: number) {
  return itemsForDay(trip, day).reduce((sum, item) => sum + item.durationHours, 0)
}

export function tripSummary(trip: Trip) {
  const destination = getDestination(trip.destinationId)
  const counts = trip.items.reduce(
    (acc, item) => {
      acc[item.category] += 1
      return acc
    },
    { attraction: 0, food: 0, stay: 0 } as Record<PlaceCategory, number>,
  )
  return {
    destination,
    counts,
    filledDays: new Set(trip.items.map((item) => item.day)).size,
    labels: Object.entries(counts)
      .filter(([, n]) => n > 0)
      .map(([key, n]) => `${n} ${categoryLabel[key as PlaceCategory]}`),
  }
}

export function loadTrips(storage: Pick<Storage, 'getItem'> = localStorage): Trip[] {
  try {
    const raw = storage.getItem(TRIPS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Trip[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveTrips(trips: Trip[], storage: Pick<Storage, 'setItem'> = localStorage) {
  storage.setItem(TRIPS_KEY, JSON.stringify(trips))
}

export function upsertTrip(trips: Trip[], next: Trip) {
  const index = trips.findIndex((trip) => trip.id === next.id)
  if (index === -1) return [next, ...trips]
  const copy = trips.slice()
  copy[index] = next
  return copy
}

export function deleteTrip(trips: Trip[], id: string) {
  return trips.filter((trip) => trip.id !== id)
}

export function formatDate(iso: string) {
  if (!iso) return '未定出发'
  const date = new Date(`${iso}T12:00:00`)
  if (Number.isNaN(date.getTime())) return iso
  return `${date.getMonth() + 1}月${date.getDate()}日`
}

export function addDays(iso: string, days: number) {
  const date = new Date(`${iso}T12:00:00`)
  date.setDate(date.getDate() + days)
  return formatDate(date.toISOString().slice(0, 10))
}

export function todayIso() {
  return new Date().toISOString().slice(0, 10)
}
