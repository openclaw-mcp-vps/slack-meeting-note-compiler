import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Slack Meeting Note Compiler',
  description: 'Compiles scattered Slack discussions into structured meeting notes with action items and decisions.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="45f15d33-8be8-4737-ae04-726f381cd9bf"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
