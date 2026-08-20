import { Router } from 'express'
import { requireAdmin } from '../middleware/auth.js'
import {
  createContact,
  getContacts,
  markContactRead,
  deleteContact,
} from '../controllers/contactController.js'

const router = Router()

router.post('/', createContact)                    // public — contact form
router.get('/', requireAdmin, getContacts)          // admin
router.patch('/:id/read', requireAdmin, markContactRead)
router.delete('/:id', requireAdmin, deleteContact)

export default router
