import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Burnout Radar — Detect Team Burnout from Slack Patterns',
  description: 'Analyze Slack message timing, emoji usage, and response patterns to identify team members showing burnout signals before it is too late.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1b575f0e-3a76-4401-a5fd-2715c557a07d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
