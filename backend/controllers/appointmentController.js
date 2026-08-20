import Appointment from '../models/Appointment.js'

// PUBLIC — from BookingPage.jsx
export async function createAppointment(req, res, next) {
  try {
    const { name, email, phone, service, preferredDate, preferredTime, message } = req.body

    if (!name || !email || !phone || !service || !preferredDate || !preferredTime) {
      return res.status(400).json({ message: 'Missing required booking fields' })
    }

    const appointment = await Appointment.create({
      name, email, phone, service, preferredDate, preferredTime, message,
    })

    res.status(201).json(appointment)
  } catch (err) {
    next(err)
  }
}

// ADMIN — AdminAppointments.jsx
export async function getAppointments(req, res, next) {
  try {
    const { status } = req.query
    const filter = status ? { status } : {}
    const appointments = await Appointment.find(filter).sort({ createdAt: -1 })
    res.json(appointments)
  } catch (err) {
    next(err)
  }
}

export async function updateAppointmentStatus(req, res, next) {
  try {
    const { status } = req.body
    const allowed = ['pending', 'confirmed', 'completed', 'cancelled']
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: `Status must be one of: ${allowed.join(', ')}` })
    }

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id, { status }, { new: true, runValidators: true }
    )
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' })

    res.json(appointment)
  } catch (err) {
    next(err)
  }
}

export async function deleteAppointment(req, res, next) {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id)
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' })
    res.json({ message: 'Appointment deleted' })
  } catch (err) {
    next(err)
  }
}
