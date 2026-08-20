import { Router } from 'express'
import { requireAdmin } from '../middleware/auth.js'
import {
  getApprovedTestimonials,
  getAllTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from '../controllers/testimonialController.js'

const router = Router()

// Public
router.get('/', getApprovedTestimonials)

// Admin
router.get('/admin/all', requireAdmin, getAllTestimonials)
router.post('/', requireAdmin, createTestimonial)
router.put('/:id', requireAdmin, updateTestimonial)
router.delete('/:id', requireAdmin, deleteTestimonial)

export default router
