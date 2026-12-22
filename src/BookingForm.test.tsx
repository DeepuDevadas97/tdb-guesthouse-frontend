import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import * as api from './api'
import BookingForm from './BookingForm'

it('blocks repeat taps and retries the same request after a lost response', async () => {
  const room = { id: 'a', type: 'Standard', house: 'Pamba', night: api.nights[1],
    checkIn: api.nights[1] + 'T14:00:00+05:30', remaining: 8, total: 10 }
  const send = vi.spyOn(api, 'createBooking').mockRejectedValueOnce(Error('timeout'))
    .mockImplementation(async data => ({ ...data, room, id: 'one', cancelled: false }))
  const done = vi.fn()
  render(<BookingForm room={room} done={done} />)
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Dev' } })
  fireEvent.change(screen.getByLabelText(/Phone/), { target: { value: '9876543210' } })
  const button = screen.getByRole('button')
  fireEvent.click(button)
  fireEvent.click(button)
  await screen.findByRole('alert')
  expect(send).toHaveBeenCalledTimes(1)
  expect(screen.getByDisplayValue('Dev')).toBeTruthy()
  fireEvent.click(button)
  await vi.waitFor(() => expect(done).toHaveBeenCalledOnce())
  expect(send.mock.calls[1]).toEqual(send.mock.calls[0])
  vi.restoreAllMocks()
})
