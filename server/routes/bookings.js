import { Router } from 'express'
import { randomUUID } from 'node:crypto'
import { appendBooking, readBookings } from '../utils/store.js'

const router = Router()

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateBooking(body) {
  const errors = []
  if (!body.name || typeof body.name !== 'string' || body.name.trim().length < 2) {
    errors.push('Please enter your full name.')
  }
  if (!body.email || typeof body.email !== 'string' || !EMAIL_RE.test(body.email)) {
    errors.push('Please enter a valid email address.')
  }
  if (!body.phone || typeof body.phone !== 'string' || body.phone.trim().length < 7) {
    errors.push('Please enter a valid phone number.')
  }
  if (!body.service || typeof body.service !== 'string') {
    errors.push('Please select a service.')
  }
  return errors
}

router.get('/', async (req, res, next) => {
  try {
    const bookings = await readBookings()
    res.json({ count: bookings.length, bookings })
  } catch (err) {
    next(err)
  }
})

router.post('/', async (req, res, next) => {
  try {
    const errors = validateBooking(req.body)
    if (errors.length > 0) {
      return res.status(400).json({ error: errors[0], errors })
    }

    const { name, email, phone, service, date, message } = req.body

    const booking = {
      id: randomUUID(),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      service,
      date: date || null,
      message: (message || '').trim(),
      createdAt: new Date().toISOString(),
    }

    await appendBooking(booking)

    res.status(201).json({
      message: `Thank you, ${booking.name.split(' ')[0]}! Your consultation request has been received — our care team will confirm within one business day.`,
      booking,
    })
  } catch (err) {
    next(err)
  }
})

export default router
