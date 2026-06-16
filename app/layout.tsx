import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/Nav'

export const metadata: Metadata = {
  title: 'InvestAI OS',
  description: 'Sistema Operacional da InvestAI',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="min-h-screen flex flex-col">
          <Nav />
          <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
            {children}
          </main>
          <footer className="text-center text-neutral-700 text-xs py-4">
            InvestAI OS · {new Date().getFullYear()}
          </footer>
        </div>
      </body>
    </html>
  )
}
