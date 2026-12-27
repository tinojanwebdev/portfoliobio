import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  let fields: Record<string, unknown>

  try {
    fields = await request.json()
  } catch {
    return NextResponse.json({ error: 'Please submit the form again.' }, { status: 400 })
  }

  // Ignore automated submissions caught by the visually hidden form field.
  if (typeof fields.website === 'string' && fields.website.trim()) {
    return NextResponse.json({ success: true })
  }

  const name = typeof fields.name === 'string' ? fields.name.trim() : ''
  const email = typeof fields.email === 'string' ? fields.email.trim() : ''
  const subject = typeof fields.subject === 'string' ? fields.subject.trim() : ''
  const message = typeof fields.message === 'string' ? fields.message.trim() : ''
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!name || name.length > 120 || !emailPattern.test(email) || email.length > 254 || !subject || subject.length > 180 || !message || message.length > 5000) {
    return NextResponse.json({ error: 'Please check your details and try again.' }, { status: 400 })
  }

  const gmailUser = process.env.GMAIL_USER
  const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '')
  if (!gmailUser || !appPassword) {
    return NextResponse.json({ error: 'Email delivery is not configured yet. Please email me directly for now.' }, { status: 503 })
  }

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: gmailUser, pass: appPassword },
      connectionTimeout: 15_000,
      greetingTimeout: 15_000,
    })

    await transporter.sendMail({
      from: gmailUser,
      to: process.env.CONTACT_EMAIL ?? 'tamilmarantwebdep@gmail.com',
      replyTo: email,
      subject: `Portfolio contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    })
  } catch (error) {
    console.error('Gmail SMTP contact delivery failed:', error)
    return NextResponse.json({ error: 'Message could not be sent right now. Please try again later.' }, { status: 502 })
  }

  return NextResponse.json({ success: true })
}
