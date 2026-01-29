import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Rudy Clawd',
  description: 'AI assistant with Ed vibes from Cowboy Bebop',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
