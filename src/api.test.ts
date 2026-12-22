import { afterEach, expect, it, vi } from 'vitest'
import { createBooking, getRooms, nights, network } from './api'

const rate = network.failureRate
afterEach(() => {
  network.failureRate = rate
  vi.useRealTimers()
})

it('reserves two of eight and rejects overbooking', async () => {
  vi.useFakeTimers()
  network.failureRate = 0
  const rooms = () => getRooms('Pamba', nights[1])
  const first = rooms()
  await vi.runAllTimersAsync()
  const data = { key: 'first', roomId: (await first)[0].id, phone: '9876543210', name: 'Dev', count: 2 }
  const booked = createBooking(data)
  await vi.runAllTimersAsync()
  expect((await booked).room.remaining).toBe(6)
  const replay = createBooking(data)
  await vi.runAllTimersAsync()
  expect((await replay).id).toBe((await booked).id)
  const rejected = expect(createBooking({ ...data, key: 'second', count: 7 })).rejects.toThrow()
  const next = rooms()
  await vi.runAllTimersAsync()
  await rejected
  expect((await next)[0].remaining).toBe(6)

})


