import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Job Notification App',
  description: 'Premium SaaS design system for job notifications',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
