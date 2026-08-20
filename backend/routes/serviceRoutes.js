import { Router } from 'express'
import { requireAdmin } from '../middleware/auth.js'
import {
  getActiveServices,
  getAllServices,
  createService,
  updateService,
  deleteService,
} from '../controllers/serviceController.js'

const router = Router()

// Public
router.get('/', getActiveServices)

// Admin
router.get('/admin/all', requireAdmin, getAllServices)
router.post('/', requireAdmin, createService)
router.put('/:id', requireAdmin, updateService)
router.delete('/:id', requireAdmin, deleteService)

export default router
