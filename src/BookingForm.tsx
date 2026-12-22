import { useLanguage } from './language'
import { useRef, useState, type FormEvent } from 'react'
import { createBooking, passed, type Room } from './api'

export default function BookingForm({ room, done }: { room: Room; done: () => void }) {
  const { t } = useLanguage()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)

  const pending = useRef(false)
  const keys = useRef(new Map<string, string>())

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current || passed(room)) return
    pending.current = true
    setError(false)
    const fields = new FormData(event.currentTarget)
    setBusy(true)
    try {
      const data = {
        roomId: room.id, name: String(fields.get('name')).trim(),
        phone: String(fields.get('phone')), count: Number(fields.get('count')),
      }
      const fingerprint = JSON.stringify(data)
      const key = keys.current.get(fingerprint) ?? crypto.randomUUID()
      keys.current.set(fingerprint, key)
      await createBooking({ ...data, key })
      done()
    } catch {
      pending.current = false
      setError(true)
      setBusy(false)
    }
  }

  return <form onSubmit={submit} className="mt-6 space-y-5 rounded-xl bg-white p-6 shadow-sm">
    <h2>{t('Book')} · {t(room.type)}</h2>
    <fieldset disabled={busy} className="grid gap-4 sm:grid-cols-3">
      <label>{t('Name')}<input name="name" autoComplete="name" required pattern=".*\S.*" /></label>
      <label>{t('Phone (10 digits)')}<input name="phone" type="tel" inputMode="numeric" required pattern="[0-9]{10}" /></label>
      <label>{t('Rooms')}<input name="count" type="number" required min={1} max={room.remaining} defaultValue={1} /></label>
    </fieldset>
    {error && <p role="alert">{t('Booking failed. Please retry.')}</p>}
    <button disabled={busy || passed(room)}>{busy ? t('Booking…') : t('Book')}</button>
  </form>
}
