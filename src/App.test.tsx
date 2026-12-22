import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import * as api from './api'
import App from './App'

it('ignores slow rooms after switching guest houses', async () => {
  vi.spyOn(api, 'getGuestHouses').mockResolvedValue(api.houses)
  let finish!: (rooms: api.Room[]) => void
  const slow = new Promise<api.Room[]>(resolve => { finish = resolve })
  const room = { id: 'a', type: 'Current', house: 'Pamba', night: api.nights[1],
    checkIn: api.nights[1] + 'T14:00:00+05:30', remaining: 8, total: 10 }
  vi.spyOn(api, 'getRooms').mockReturnValueOnce(slow).mockResolvedValue([room])
  render(<App />)
  fireEvent.change(await screen.findByLabelText(/Guest house/), { target: { value: 'Pamba' } })
  await screen.findByText('Current')
  await act(async () => finish([{ ...room, type: 'Old' }]))
  expect(screen.queryByText('Old')).toBeNull()
  expect(screen.getByText('Current')).toBeTruthy()
  vi.restoreAllMocks()
}
)
