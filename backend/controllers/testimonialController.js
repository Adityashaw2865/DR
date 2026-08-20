import Testimonial from '../models/Testimonial.js'

// PUBLIC — HomePage.jsx / TeamPage.jsx (approved only)
export async function getApprovedTestimonials(req, res, next) {
  try {
    const testimonials = await Testimonial.find({ approved: true }).sort({ createdAt: -1 })
    res.json(testimonials)
  } catch (err) {
    next(err)
  }
}

// ADMIN — AdminTestimonials.jsx
export async function getAllTestimonials(req, res, next) {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 })
    res.json(testimonials)
  } catch (err) {
    next(err)
  }
}

export async function createTestimonial(req, res, next) {
  try {
    const testimonial = await Testimonial.create(req.body)
    res.status(201).json(testimonial)
  } catch (err) {
    next(err)
  }
}

export async function updateTestimonial(req, res, next) {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    })
    if (!testimonial) return res.status(404).json({ message: 'Testimonial not found' })
    res.json(testimonial)
  } catch (err) {
    next(err)
  }
}

export async function deleteTestimonial(req, res, next) {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id)
    if (!testimonial) return res.status(404).json({ message: 'Testimonial not found' })
    res.json({ message: 'Testimonial deleted' })
  } catch (err) {
    next(err)
  }
}
