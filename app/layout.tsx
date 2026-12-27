import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Tamilmaran Tinojan — Full-Stack Developer',
  description:
    'Portfolio of Tamilmaran Tinojan, a full-stack developer and Computer Science in IT undergraduate based in Vavuniya, Sri Lanka.',
  openGraph: {
    title: 'Tamilmaran Tinojan — Full-Stack Developer',
    description:
      'Building practical full-stack products, ERP systems, and cloud-ready software from Vavuniya, Sri Lanka.',
    type: 'profile',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f2f5f4' },
    { media: '(prefers-color-scheme: dark)', color: '#10191c' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html className="dark bg-background" lang="en">
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
