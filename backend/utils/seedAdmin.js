import 'dotenv/config'
import { connectDB } from '../config/db.js'
import Admin from '../models/Admin.js'
import mongoose from 'mongoose'

async function seed() {
  await connectDB()

  const email = process.env.ADMIN_EMAIL
  const password = process.env.ADMIN_PASSWORD

  if (!email || !password) {
    console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env before seeding')
    process.exit(1)
  }

  const existing = await Admin.findOne({ email: email.toLowerCase() })
  if (existing) {
    console.log(`Admin already exists: ${email}`)
  } else {
    await Admin.create({ email, password, name: 'Dr. Subhoneel' })
    console.log(`Admin created: ${email}`)
  }

  await mongoose.disconnect()
  process.exit(0)
}

seed().catch(err => {
  console.error(err)
  process.exit(1)
})
