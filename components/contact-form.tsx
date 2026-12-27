'use client'

import { useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'

export function ContactForm() {
  const [notice, setNotice] = useState('')
  const [isSending, setIsSending] = useState(false)
  const contactApiUrl = process.env.NEXT_PUBLIC_CONTACT_API_URL

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!contactApiUrl) {
      setNotice('The contact form is not connected yet. Please try again later.')
      return
    }

    setIsSending(true)
    setNotice('')

    try {
      const response = await fetch(contactApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error ?? 'Message could not be sent.')
      setNotice('Thanks! Your message has been sent.')
      form.reset()
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Message could not be sent. Please try again.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label aria-hidden="true" className="contact-honeypot" tabIndex={-1}>
        Website<input autoComplete="off" name="website" tabIndex={-1} />
      </label>
      <div className="form-fields-row">
        <label className="form-field">
          <span>Your name</span>
          <input autoComplete="name" name="name" placeholder="Jane Smith" required />
        </label>
        <label className="form-field">
          <span>Email address</span>
          <input autoComplete="email" name="email" placeholder="jane@example.com" required type="email" />
        </label>
      </div>
      <label className="form-field">
        <span>Subject</span>
        <input name="subject" placeholder="What would you like to build?" required />
      </label>
      <label className="form-field">
        <span>Message</span>
        <textarea name="message" placeholder="A few details about your project..." required rows={5} />
      </label>
      <div className="form-submit-row">
        <button className="button-primary" disabled={isSending} type="submit">{isSending ? 'Sending…' : 'Send message'} <ArrowUpRight aria-hidden="true" size={17} /></button>
        {notice && <p aria-live="polite" className="form-notice">{notice}</p>}
      </div>
    </form>
  )
}
