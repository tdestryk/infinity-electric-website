import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Infinity Electric | Electrician in Lakewood & Denver, CO',
  description: 'Family-owned, licensed and insured electrician serving Denver and the metro area. Residential and commercial electrical work, from small repairs to full builds.',
  icons: {
    icon: '/logo.png',
  },
  openGraph: {
    title: 'Infinity Electric | Electrician in Lakewood & Denver, CO',
    description: 'Family-owned, licensed and insured electrician serving Denver and the metro area.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: 'white',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html className="light bg-background" lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
