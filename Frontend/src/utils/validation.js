export function validateCallbackForm({ name, phone, email, message }) {
  const errors = {}

  if (!name.trim()) errors.name = 'Name is required'
  else if (name.trim().length < 2) errors.name = 'Name must be at least 2 characters'

  if (!phone.trim()) errors.phone = 'Phone number is required'
  else if (!/^[\d\s\-+()]{7,20}$/.test(phone.trim())) errors.phone = 'Enter a valid phone number'

  if (!email.trim()) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter a valid email'

  if (message.trim().length > 500) errors.message = 'Message must be under 500 characters'

  return errors
}
