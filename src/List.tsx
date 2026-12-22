import { useEffect, useState, type ReactNode } from 'react'

type Props<T> = { load: () => Promise<T[]>; children: (items: T[]) => ReactNode }

export default function List<T>({ load, children }: Props<T>) {
  const [items, setItems] = useState<T[]>()
  const [failed, setFailed] = useState(false)
  const [attempt, retry] = useState(0)
  useEffect(() => {
    let active = true
    load().then(data => { if (active) setItems(data) })
      .catch(() => { if (active) setFailed(true) })
    return () => { active = false }
  }, [load, attempt])

  if (failed) return <div role="alert">Could not load. <button onClick={() => {
    setFailed(false)
    retry(attempt + 1)
  }}>Retry</button></div>
  if (!items) return <p role="status">Loading…</p>
  return items.length ? children(items) : <p>No results</p>
}
