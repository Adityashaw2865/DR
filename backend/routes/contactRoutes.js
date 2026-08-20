import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { requireAdmin } from '../middleware/auth.js'
import {
  createContact,
  getContacts,
  markContactRead,
  deleteContact,
} from '../controllers/contactController.js'

const router = Router()

// Max 10 contact submissions per 15 min per IP — prevents spam/abuse of the public form
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: 'Too many messages sent. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
})

router.post('/', contactLimiter, createContact)     // public — contact form
router.get('/', requireAdmin, getContacts)           // admin
router.patch('/:id/read', requireAdmin, markContactRead)
router.delete('/:id', requireAdmin, deleteContact)

export default router
