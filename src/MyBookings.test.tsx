import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import * as api from './api'
import MyBookings from './MyBookings'

it('immediately cancels then restores a failed cancellation and explains past check-in', async () => {
  const room = { id: 'a', type: 'Standard', house: 'Pamba', night: api.nights[1],
    checkIn: api.nights[1] + 'T14:00:00+05:30', remaining: 8, total: 10 }
  const booking = { room, roomId: 'a', id: 'one', name: 'Dev', phone: '9876543210',
    key: 'x', count: 2, cancelled: false }
  vi.spyOn(api, 'getBookings').mockResolvedValue([booking,
    { ...booking, id: 'two', room: { ...room, checkIn: '2020-01-01T00:00:00+05:30' } }])
  vi.spyOn(window, 'confirm').mockReturnValue(true)
  vi.spyOn(api, 'cancelBooking').mockRejectedValue(Error())
  const view = render(<MyBookings />)
  fireEvent.change(screen.getByLabelText(/Phone/), { target: { value: booking.phone } })
  fireEvent.click(screen.getByText('Find bookings'))
  fireEvent.click(await screen.findByText('Cancel booking'))
  expect(screen.getByText('Check-in passed')).toBeTruthy()
  expect(screen.getByText('Cancelled')).toBeTruthy()
  await screen.findByRole('alert')
  expect(screen.getAllByText('Confirmed')).toHaveLength(2)
  view.unmount()
  vi.restoreAllMocks()
})
