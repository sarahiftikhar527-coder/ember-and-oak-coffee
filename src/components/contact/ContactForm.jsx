import { useState } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'

const initial = { name: '', email: '', subject: '', message: '' }

export default function ContactForm() {
  const [form, setForm] = useState(initial)
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required.'
    if (!form.email.trim()) errs.email = 'Email is required.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email.'
    if (!form.message.trim()) errs.message = 'Tell us a little about your message.'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      // Dummy submit — wire up to a real endpoint later.
      setSent(true)
      setForm(initial)
    }
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-gold-500/25 bg-espresso-800/40 p-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-gold-500" />
        <h3 className="mt-4 text-xl text-cream-100">Message sent</h3>
        <p className="mt-2 max-w-xs text-sm text-muted-400">
          Thanks for reaching out — we typically reply within one business day.
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-6 text-sm font-medium text-gold-400 underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm text-cream-200/85">
            Name
          </label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            type="text"
            placeholder="Jordan Lee"
            className="w-full rounded-xl border border-cream-200/15 bg-espresso-800/50 px-4 py-3 text-sm text-cream-100 placeholder:text-muted-600 focus:border-gold-500/60 focus:outline-none"
          />
          {errors.name && <p className="mt-1.5 text-xs text-rust-400">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm text-cream-200/85">
            Email
          </label>
          <input
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            placeholder="jordan@email.com"
            className="w-full rounded-xl border border-cream-200/15 bg-espresso-800/50 px-4 py-3 text-sm text-cream-100 placeholder:text-muted-600 focus:border-gold-500/60 focus:outline-none"
          />
          {errors.email && <p className="mt-1.5 text-xs text-rust-400">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-sm text-cream-200/85">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          type="text"
          placeholder="Wholesale inquiry, private event, feedback..."
          className="w-full rounded-xl border border-cream-200/15 bg-espresso-800/50 px-4 py-3 text-sm text-cream-100 placeholder:text-muted-600 focus:border-gold-500/60 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm text-cream-200/85">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={5}
          placeholder="Tell us what's on your mind..."
          className="w-full resize-none rounded-xl border border-cream-200/15 bg-espresso-800/50 px-4 py-3 text-sm text-cream-100 placeholder:text-muted-600 focus:border-gold-500/60 focus:outline-none"
        />
        {errors.message && <p className="mt-1.5 text-xs text-rust-400">{errors.message}</p>}
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto">
        Send Message <Send className="h-4 w-4" />
      </button>
    </form>
  )
}
