const zone = 'Asia/Kolkata'
const day = new Intl.DateTimeFormat('sv-SE', { timeZone: zone })
export const nights = Array.from({ length: 7 }, (_, i) => day.format(Date.now() + i * 86400000))
export const houses = ['Sannidhanam', 'Pamba', 'Nilakkal']
export const format = (date: string) => new Date(date).toLocaleString('en-IN', {
  timeZone: zone, dateStyle: 'medium', timeStyle: date.includes('T') ? 'short' : undefined,
})

const inventory = houses.flatMap(house => nights.flatMap((night, i) =>
  ['Standard', 'Deluxe', 'Family'].map((type, j) => ({
    id: [house, night, type].join('-'), house, night, type,
    checkIn: night + 'T' + ['14:00', '00:00', '18:00'][j] + ':00+05:30',
    total: 10, remaining: i === 3 ? 0 : [8, 4, 2][j],
  }))
))
export type Room = typeof inventory[number]
export type Request = { key: string; roomId: string; name: string; phone: string; count: number }
export type Booking = Request & { id: string; room: Room; cancelled: boolean }
const bookings: Booking[] = []

export const network = { failureRate: Number(import.meta.env.VITE_FAILURE_RATE ?? 0.2) }
async function call<T>(work: () => T): Promise<T> {
  await new Promise(resolve => setTimeout(resolve, 200 + Math.floor(Math.random() * 1301)))
  if (Math.random() < network.failureRate) throw Error('Network error')
  return structuredClone(work())
}

export const getGuestHouses = () => call(() => houses)
export const getRooms = (house: string, night: string) =>
  call(() => inventory.filter(r => r.house === house && r.night === night))
export const getBookings = (phone: string) => call(() => bookings.filter(b => b.phone === phone))
export const passed = (room: Room) => Date.parse(room.checkIn) <= Date.now()

export function createBooking(data: Request) {
  return call(() => {
    const prior = bookings.find(b => b.key === data.key)
    if (prior) {
      if (prior.roomId !== data.roomId || prior.count !== data.count ||
          prior.name !== data.name || prior.phone !== data.phone) throw Error('Key conflict')
      return prior
    }
    const room = inventory.find(r => r.id === data.roomId)
    if (!room || passed(room) || !Number.isInteger(data.count) ||
        data.count < 1 || data.count > room.remaining ||
        !data.name.trim() || !/^\d{10}$/.test(data.phone)) throw Error('Invalid booking')
    room.remaining -= data.count
    const booking = { ...data, room, id: crypto.randomUUID(), cancelled: false }
    bookings.push(booking)
    return booking
  })
}

export function cancelBooking(id: string) {
  return call(() => {
    const booking = bookings.find(b => b.id === id)
    if (!booking || booking.cancelled || passed(booking.room)) throw Error('Cannot cancel')
    booking.cancelled = true
    booking.room.remaining += booking.count
    return booking
  })
}
