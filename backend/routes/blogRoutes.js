import { Router } from 'express'
import { requireAdmin } from '../middleware/auth.js'
import {
  getPublishedPosts,
  getPostBySlug,
  getAllPosts,
  createPost,
  updatePost,
  deletePost,
} from '../controllers/blogController.js'

const router = Router()

// Public
router.get('/', getPublishedPosts)
router.get('/slug/:slug', getPostBySlug)

// Admin
router.get('/admin/all', requireAdmin, getAllPosts)
router.post('/', requireAdmin, createPost)
router.put('/:id', requireAdmin, updatePost)
router.delete('/:id', requireAdmin, deletePost)

export default router
