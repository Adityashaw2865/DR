import { Router } from 'express'
import { requireAdmin } from '../middleware/auth.js'
import {
  createAppointment,
  getAppointments,
  updateAppointmentStatus,
  deleteAppointment,
} from '../controllers/appointmentController.js'

const router = Router()

router.post('/', createAppointment)                          // public — booking form
router.get('/', requireAdmin, getAppointments)                // admin
router.patch('/:id/status', requireAdmin, updateAppointmentStatus)
router.delete('/:id', requireAdmin, deleteAppointment)

export default router
