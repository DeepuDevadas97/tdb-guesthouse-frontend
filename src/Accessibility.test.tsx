import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import * as api from './api'
import App from './App'

it('localizes dates and labels, then focuses confirmation', async () => {
  const room = { id: 'a', type: 'Standard', house: 'Pamba', night: api.nights[1],
    checkIn: api.nights[1] + 'T14:00:00+05:30', remaining: 8, total: 10 }
  vi.spyOn(api, 'getGuestHouses').mockResolvedValue(['Pamba'])
  vi.spyOn(api, 'getRooms').mockResolvedValue([room])
  vi.spyOn(api, 'createBooking').mockImplementation(async data =>
    ({ ...data, id: 'one', room, cancelled: false }))
  render(<App />)
  await screen.findByText('Standard')
  const english = screen.getByLabelText('Night').textContent
  fireEvent.click(screen.getByText('മലയാളം'))
  expect(screen.getByLabelText('താമസ തീയതി').textContent).not.toBe(english)
  expect(localStorage.getItem('language')).toBe('ml')
  fireEvent.click(screen.getByRole('radio'))
  fireEvent.change(screen.getByLabelText('പേര്'), { target: { value: 'Dev' } })
  fireEvent.change(screen.getByLabelText(/ഫോൺ/), { target: { value: '9876543210' } })
  fireEvent.click(screen.getByRole('button', { name: 'ബുക്ക് ചെയ്യുക' }))
  await waitFor(() => expect(document.activeElement).toBe(screen.getByText('ബുക്കിംഗ് സ്ഥിരീകരിച്ചു')))
  fireEvent.click(await screen.findByRole('radio'))
  expect(screen.queryByText('ബുക്കിംഗ് സ്ഥിരീകരിച്ചു')).toBeNull()
  vi.restoreAllMocks()
})
