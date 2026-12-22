import { Language, useLanguage } from './language'
import MyBookings from './MyBookings'
import { useRef, useCallback, useEffect, useState } from 'react'
import { getGuestHouses, getRooms, nights, passed, type Room } from './api'
import List from './List'
import BookingForm from './BookingForm'

function Availability({ house, night }: { house: string; night: string }) {
  const { t, format } = useLanguage()
  const result = useRef<HTMLParagraphElement>(null)
  const load = useCallback(() => getRooms(house, night), [house, night])
  const [selected, select] = useState<Room>()
  const [revision, refresh] = useState(0)
  useEffect(() => {
    if (revision) result.current?.focus()
  }, [revision])
  return <>
    <p ref={result} role="status" tabIndex={-1} className="my-4 font-bold text-teal-900">
      {revision > 0 && !selected && t('Booking confirmed')}
    </p>
    <List key={revision} load={load}>{rooms =>
      <fieldset className="grid gap-4 sm:grid-cols-3">
        <legend className="mb-4 text-xl font-bold">{t('Room type')}</legend>
        {rooms.map(room => {
          const reason = passed(room) ? 'Check-in passed' : !room.remaining ? 'Fully booked' : ''
          return <label key={room.id} className="rounded-xl border border-stone-300 bg-white p-5 shadow-sm has-checked:border-teal-800 has-checked:bg-teal-50 has-disabled:bg-stone-200">
            <span className="flex items-center gap-3 text-lg">
              <input type="radio" name="room" className="size-5 accent-teal-900"
                disabled={!!reason} checked={selected?.id === room.id} onChange={() => select(room)} />
              {t(room.type)}
            </span>
            <span className="font-normal">{t('Check-in')} · {format(room.checkIn)} IST</span>
            <span className="text-teal-900">{room.remaining} / {room.total} {t('available')}</span>
            {reason && <span>{t(reason)}</span>}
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
  const { t, format } = useLanguage()
  const [query, update] = useState(location.search)
  const params = new URLSearchParams(query)
  const house = houses.find(h => h === params.get('house')) ?? houses[0]
  const night = nights.find(n => n === params.get('night')) ?? nights[1]

  useEffect(() => {
    history.replaceState(null, '', '?' + new URLSearchParams({ house, night }))
    function back() { update(location.search) }
    window.addEventListener('popstate', back)
    return () => window.removeEventListener('popstate', back)
  }, [house, night])

  function change(key: string, value: string) {
    const next = new URLSearchParams({ house, night, [key]: value })
    history.pushState(null, '', '?' + next)
    update(location.search)
  }
  return <>
    <div className="mb-8 grid gap-4 rounded-xl bg-white p-6 shadow-sm sm:grid-cols-2">
      <label>{t('Guest house')}<select value={house} onChange={e => change('house', e.target.value)}>
        {houses.map(h => <option key={h} value={h}>{t(h)}</option>)}
      </select></label>
      <label>{t('Night')}<select value={night} onChange={e => change('night', e.target.value)}>
        {nights.map(n => <option key={n} value={n}>{format(n)}</option>)}
      </select></label>
    </div>
    <Availability key={house + night} house={house} night={night} />
  </>
}

export default function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem('language') === 'ml' ? 'ml' : 'en')
  useEffect(() => {
    document.documentElement.lang = language
    localStorage.setItem('language', language)
  }, [language])
  return <Language.Provider value={language}>
    <Page toggle={() => setLanguage(language === 'ml' ? 'en' : 'ml')} />
  </Language.Provider>
}

function Page({ toggle }: { toggle: () => void }) {
  const { t } = useLanguage()
  const [mine, showMine] = useState(false)
  return <>
    <header className="border-b-4 border-amber-500 bg-teal-950 text-white">
      <div className="mx-auto max-w-5xl px-5 py-9">
        <button className="mb-3 border border-white sm:float-right" onClick={toggle}>
          <span lang="en">English</span> / <span lang="ml">മലയാളം</span>
        </button>
        <p className="text-sm font-bold tracking-widest text-amber-200">{t('Travancore Devaswom Board')}</p>
        <h1 className="mt-2 font-serif text-4xl">{t('Guest house booking')}</h1>
      </div>
    </header>
    <main className="mx-auto max-w-5xl px-5 py-8">
      <button className="mb-6" onClick={() => showMine(!mine)}>{mine ? t('Back to rooms') : t('My bookings')}</button>
      {mine ? <MyBookings /> : <List load={getGuestHouses}>{houses => <Search houses={houses} />}</List>}
    </main>
  </>
}
