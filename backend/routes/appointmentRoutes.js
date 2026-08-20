import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { requireAdmin } from '../middleware/auth.js'
import {
  createAppointment,
  getAppointments,
  updateAppointmentStatus,
  deleteAppointment,
} from '../controllers/appointmentController.js'

const router = Router()

// Max 10 booking submissions per 15 min per IP — prevents spam/abuse of the public form
const bookingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: 'Too many booking attempts. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
})

router.post('/', bookingLimiter, createAppointment)          // public — booking form
router.get('/', requireAdmin, getAppointments)                // admin
router.patch('/:id/status', requireAdmin, updateAppointmentStatus)
router.delete('/:id', requireAdmin, deleteAppointment)

export default router
