const nodemailer = require('nodemailer')

const defaultOrigins = ['https://tinojanwebdev.github.io', 'http://localhost:3000']

module.exports = async function contact(request, response) {
  const allowedOrigins = (process.env.ALLOWED_ORIGINS || defaultOrigins.join(','))
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean)
  const requestOrigin = request.headers.origin

  if (requestOrigin && !allowedOrigins.includes(requestOrigin)) {
    return response.status(403).json({ error: 'This website is not allowed to submit the contact form.' })
  }

  response.setHeader('Access-Control-Allow-Origin', requestOrigin || allowedOrigins[0])
  response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  response.setHeader('Vary', 'Origin')

  if (request.method === 'OPTIONS') return response.status(204).end()
  if (request.method !== 'POST') return response.status(405).json({ error: 'Method not allowed.' })

  const fields = typeof request.body === 'string' ? JSON.parse(request.body) : request.body || {}
  if (typeof fields.website === 'string' && fields.website.trim()) {
    return response.status(200).json({ success: true })
  }

  const name = typeof fields.name === 'string' ? fields.name.trim() : ''
  const email = typeof fields.email === 'string' ? fields.email.trim() : ''
  const subject = typeof fields.subject === 'string' ? fields.subject.trim() : ''
  const message = typeof fields.message === 'string' ? fields.message.trim() : ''
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!name || name.length > 120 || !emailPattern.test(email) || email.length > 254 || !subject || subject.length > 180 || !message || message.length > 5000) {
    return response.status(400).json({ error: 'Please check your details and try again.' })
  }

  const gmailUser = process.env.GMAIL_USER
  const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '')
  if (!gmailUser || !appPassword) {
    return response.status(503).json({ error: 'Email delivery is not configured yet. Please try again later.' })
  }

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: gmailUser, pass: appPassword },
      connectionTimeout: 15000,
      greetingTimeout: 15000,
    })

    await transporter.sendMail({
      from: gmailUser,
      to: process.env.CONTACT_EMAIL || 'tamilmarantwebdep@gmail.com',
      replyTo: email,
      subject: `Portfolio contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    })
  } catch (error) {
    console.error('Gmail SMTP contact delivery failed:', error?.code || 'unknown error')
    return response.status(502).json({ error: 'Message could not be sent right now. Please try again later.' })
  }

  return response.status(200).json({ success: true })
}
