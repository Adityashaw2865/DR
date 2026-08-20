import mongoose from 'mongoose'

const testimonialSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true, trim: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    message: { type: String, required: true },
    approved: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export default mongoose.model('Testimonial', testimonialSchema)
