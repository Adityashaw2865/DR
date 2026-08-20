import Contact from '../models/Contact.js'

// PUBLIC — from ContactPage.jsx
export async function createContact(req, res, next) {
  try {
    const { name, email, phone, subject, message } = req.body

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email and message are required' })
    }

    const contact = await Contact.create({ name, email, phone, subject, message })
    res.status(201).json(contact)
  } catch (err) {
    next(err)
  }
}

// ADMIN — AdminContacts.jsx
export async function getContacts(req, res, next) {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 })
    res.json(contacts)
  } catch (err) {
    next(err)
  }
}

export async function markContactRead(req, res, next) {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id, { read: true }, { new: true }
    )
    if (!contact) return res.status(404).json({ message: 'Contact not found' })
    res.json(contact)
  } catch (err) {
    next(err)
  }
}

export async function deleteContact(req, res, next) {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id)
    if (!contact) return res.status(404).json({ message: 'Contact not found' })
    res.json({ message: 'Contact deleted' })
  } catch (err) {
    next(err)
  }
}
