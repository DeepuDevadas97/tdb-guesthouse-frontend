import { useEffect, useState } from 'react'
import { cancelBooking, format, getBookings, passed, type Booking } from './api'

export default function MyBookings() {
  const [items, setItems] = useState<Booking[]>()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [, tick] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => tick(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  async function search(phone: string) {
    setBusy(true)
    setItems(undefined)
    setError('')
    try {
      setItems(await getBookings(phone))
    } catch {
      setError('Could not load. Please retry.')
    } finally {
      setBusy(false)
    }
  }

  async function cancel(item: Booking) {
    if (!items || !window.confirm('Cancel this booking?')) return
    setBusy(true)
    setError('')
    setItems(items.map(b => b.id === item.id ? { ...b, cancelled: true } : b))
    try {
      await cancelBooking(item.id)
    } catch {
      setItems(items)
      setError('Cancellation failed. Your booking is still confirmed.')
    } finally {
      setBusy(false)
    }
  }

  return <section className="space-y-5">
    <form className="flex flex-wrap items-end gap-4" onSubmit={event => {
      event.preventDefault()
      void search(String(new FormData(event.currentTarget).get('phone')))
    }}>
      <label>Phone (10 digits)<input type="tel" onChange={() => { setItems(undefined); setError('') }} name="phone" pattern="[0-9]{10}" required disabled={busy} /></label>
      <button disabled={busy}>Find bookings</button>
    </form>
    {error && <p role="alert">{error}</p>}
    {busy && <p role="status">Updating…</p>}
    {items?.length === 0 && <p>No results</p>}
    {items?.map(item => <article key={item.id} className="space-y-3 rounded-xl bg-white p-6 shadow-sm">
      <h2>{item.room.house} · {item.room.type}</h2>
      <p>Check-in · {format(item.room.checkIn)} IST</p>
      <p>Rooms · {item.count}</p>
      <strong className="block" role="status">{item.cancelled ? 'Cancelled' : 'Confirmed'}</strong>
      {!item.cancelled && (passed(item.room) ? <p>Check-in passed</p> :
        <button disabled={busy} onClick={() => cancel(item)}>Cancel booking</button>)}
    </article>)}
  </section>
}
