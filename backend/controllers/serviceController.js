import Service from '../models/Service.js'

// PUBLIC — ServicesPage.jsx
export async function getActiveServices(req, res, next) {
  try {
    const services = await Service.find({ active: true }).sort({ order: 1 })
    res.json(services)
  } catch (err) {
    next(err)
  }
}

// ADMIN — AdminServices.jsx
export async function getAllServices(req, res, next) {
  try {
    const services = await Service.find().sort({ order: 1 })
    res.json(services)
  } catch (err) {
    next(err)
  }
}

export async function createService(req, res, next) {
  try {
    const service = await Service.create(req.body)
    res.status(201).json(service)
  } catch (err) {
    next(err)
  }
}

export async function updateService(req, res, next) {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    })
    if (!service) return res.status(404).json({ message: 'Service not found' })
    res.json(service)
  } catch (err) {
    next(err)
  }
}

export async function deleteService(req, res, next) {
  try {
    const service = await Service.findByIdAndDelete(req.params.id)
    if (!service) return res.status(404).json({ message: 'Service not found' })
    res.json({ message: 'Service deleted' })
  } catch (err) {
    next(err)
  }
}
