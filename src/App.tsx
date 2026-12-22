import { useCallback, useState } from 'react'
import { format, getGuestHouses, getRooms, nights, passed, type Room } from './api'
import List from './List'
import BookingForm from './BookingForm'

function Availability({ house, night }: { house: string; night: string }) {
  const load = useCallback(() => getRooms(house, night), [house, night])
  const [selected, select] = useState<Room>()
  const [revision, refresh] = useState(0)
  return <>
    {revision > 0 && <p role="status" className="my-4 font-bold text-teal-900">Booking confirmed</p>}
    <List key={revision} load={load}>{rooms =>
      <fieldset className="grid gap-4 sm:grid-cols-3">
        <legend className="mb-4 text-xl font-bold">Room type</legend>
        {rooms.map(room => {
          const reason = passed(room) ? 'Check-in passed' : !room.remaining ? 'Fully booked' : ''
          return <label key={room.id} className="rounded-xl border border-stone-300 bg-white p-5 shadow-sm has-checked:border-teal-800 has-checked:bg-teal-50 has-disabled:bg-stone-200">
            <span className="flex items-center gap-3 text-lg">
              <input type="radio" name="room" className="size-5 accent-teal-900"
                disabled={!!reason} checked={selected?.id === room.id} onChange={() => select(room)} />
              {room.type}
            </span>
            <span className="font-normal">Check-in · {format(room.checkIn)} IST</span>
            <span className="text-teal-900">{room.remaining} / {room.total} available</span>
            {reason && <span>{reason}</span>}
          </label>
        })}
      </fieldset>
    }</List>
    {selected && <BookingForm key={selected.id} room={selected} done={() => {
      select(undefined)
      refresh(value => value + 1)
    }} />}
  </>
}

function Search({ houses }: { houses: string[] }) {
  const [house, setHouse] = useState(houses[0])
  const [night, setNight] = useState(nights[1])
  return <>
    <div className="mb-8 grid gap-4 rounded-xl bg-white p-6 shadow-sm sm:grid-cols-2">
      <label>Guest house<select value={house} onChange={e => setHouse(e.target.value)}>
        {houses.map(h => <option key={h}>{h}</option>)}
      </select></label>
      <label>Night<select value={night} onChange={e => setNight(e.target.value)}>
        {nights.map(n => <option key={n} value={n}>{format(n)}</option>)}
      </select></label>
    </div>
    <Availability key={house + night} house={house} night={night} />
  </>
}

export default function App() {
  return <>
    <header className="border-b-4 border-amber-500 bg-teal-950 text-white">
      <div className="mx-auto max-w-5xl px-5 py-9">
        <p className="text-sm font-bold tracking-widest text-amber-200">Travancore Devaswom Board</p>
        <h1 className="mt-2 font-serif text-4xl">Guest house booking</h1>
      </div>
    </header>
    <main className="mx-auto max-w-5xl px-5 py-8">
      <List load={getGuestHouses}>{houses => <Search houses={houses} />}</List>
    </main>
  </>
}
