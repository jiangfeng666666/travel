import { describe, expect, it } from 'vitest'
import type { Place } from '../data/destinations'
import {
  addCustomItem,
  addPlaceToDay,
  createTrip,
  dayHours,
  deleteTrip,
  itemsForDay,
  moveItem,
  removeItem,
  upsertTrip,
} from './trips'
import { toggleFavorite } from './favorites'
import { searchDestinations } from '../data/destinations'

const place: Place = {
  id: 'fushimi',
  name: '伏见稻荷大社',
  category: 'attraction',
  durationHours: 2.5,
  cost: '免费',
  note: '清晨去',
  image: '',
}

describe('行程规划', () => {
  it('按目的地创建行程并限制天数', () => {
    const trip = createTrip({
      destinationId: 'kyoto',
      startDate: '2026-09-01',
      days: 40,
    })
    expect(trip.name).toBe('京都14日')
    expect(trip.days).toBe(14)
    expect(trip.destinationId).toBe('kyoto')
  })

  it('把景点加入某一天，且同一天不重复', () => {
    let trip = createTrip({ destinationId: 'kyoto', startDate: '2026-09-01', days: 4 })
    trip = addPlaceToDay(trip, place, 2)
    trip = addPlaceToDay(trip, place, 2)
    expect(itemsForDay(trip, 2)).toHaveLength(1)
    expect(dayHours(trip, 2)).toBe(2.5)
  })

  it('可移动、删除，并支持自定义事项', () => {
    let trip = createTrip({ destinationId: 'chengdu', startDate: '2026-10-01', days: 3 })
    trip = addPlaceToDay(trip, place, 1)
    trip = moveItem(trip, trip.items[0].id, 3)
    expect(itemsForDay(trip, 3)).toHaveLength(1)
    trip = addCustomItem(trip, { title: '宽窄巷子夜走', category: 'attraction', day: 2 })
    expect(trip.items).toHaveLength(2)
    trip = removeItem(trip, trip.items[0].id)
    expect(trip.items).toHaveLength(1)
    expect(trip.items[0].title).toBe('宽窄巷子夜走')
  })

  it('upsert 与删除行程列表', () => {
    const trip = createTrip({ destinationId: 'bali', startDate: '2026-08-01', days: 5 })
    const list = upsertTrip([], trip)
    expect(list).toHaveLength(1)
    expect(deleteTrip(list, trip.id)).toHaveLength(0)
  })
})

describe('收藏与搜索', () => {
  it('切换收藏', () => {
    expect(toggleFavorite([], 'kyoto')).toEqual(['kyoto'])
    expect(toggleFavorite(['kyoto'], 'kyoto')).toEqual([])
  })

  it('按中英文和景点名搜索目的地', () => {
    expect(searchDestinations('Kyoto')[0].id).toBe('kyoto')
    expect(searchDestinations('熊猫')[0].id).toBe('chengdu')
    expect(searchDestinations('不存在的地方')).toHaveLength(0)
  })
})
