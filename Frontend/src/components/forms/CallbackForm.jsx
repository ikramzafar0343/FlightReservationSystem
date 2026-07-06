import { useState } from 'react'
import { validateCallbackForm } from '../../utils/validation'
import Button from '../buttons/Button'
import { cn } from '../../utils/cn'

const FIELDS = [
  { name: 'name', label: 'Full Name', type: 'text', required: true, autoComplete: 'name' },
  { name: 'phone', label: 'Phone Number', type: 'tel', required: true, autoComplete: 'tel' },
  { name: 'email', label: 'Email Address', type: 'email', required: true, autoComplete: 'email' },
]

export default function CallbackForm({ onSuccess, className }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateCallbackForm(form)
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors)
      return
    }
    setSubmitted(true)
    onSuccess?.()
  }

  if (submitted) {
    return (
      <div className={cn('rounded-2xl bg-success/10 border border-success/20 p-8 text-center', className)} role="status">
        <p className="text-lg font-semibold text-primary mb-2">Request Received!</p>
        <p className="text-text-secondary">A travel specialist will call you within 15 minutes.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={cn('space-y-5', className)} noValidate>
      {FIELDS.map(({ name, label, type, required, autoComplete }) => (
        <div key={name}>
          <label htmlFor={name} className="block text-sm font-medium text-primary mb-2">
            {label} {required && <span className="text-error" aria-hidden>*</span>}
          </label>
          <input
            id={name}
            name={name}
            type={type}
            required={required}
            autoComplete={autoComplete}
            value={form[name]}
            onChange={handleChange}
            aria-invalid={!!errors[name]}
            aria-describedby={errors[name] ? `${name}-error` : undefined}
            className={cn(
              'w-full rounded-xl border bg-background px-4 py-3.5 text-primary transition-colors',
              'placeholder:text-text-secondary/60 focus:border-accent focus:ring-2 focus:ring-accent/20',
              errors[name] ? 'border-error' : 'border-border',
            )}
            placeholder={`Enter your ${label.toLowerCase()}`}
          />
          {errors[name] && (
            <p id={`${name}-error`} className="mt-1.5 text-sm text-error" role="alert">
              {errors[name]}
            </p>
          )}
        </div>
      ))}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-primary mb-2">
          Message <span className="text-text-secondary font-normal">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-primary placeholder:text-text-secondary/60 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-colors resize-none"
          placeholder="Tell us about your travel plans..."
        />
      </div>
      <Button type="submit" variant="primary" size="lg" className="w-full">
        Request Callback
      </Button>
    </form>
  )
}
