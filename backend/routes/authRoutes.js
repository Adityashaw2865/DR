import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { login, me } from '../controllers/authController.js'
import { requireAdmin } from '../middleware/auth.js'

const router = Router()

// Max 5 login attempts per 15 min per IP — mirrors the old frontend lockout
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { message: 'Too many login attempts. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
})

router.post('/login', loginLimiter, login)
router.get('/me', requireAdmin, me)

export default router
