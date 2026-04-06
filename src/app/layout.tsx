// src/app/layout.tsx
import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import CartDrawer from '@/modules/cart/CartDrawer'
import { Box } from '@/components/ui/antigravity'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

export const metadata: Metadata = {
  title: 'Antigravity Farm Store',
  description: 'Cửa hàng nông sản hiện đại cung cấp bởi Antigravity UI.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" className={`${inter.variable} ${outfit.variable}`}>
      <body className="min-h-screen bg-white font-outfit antialiased selection:bg-emerald-100 selection:text-emerald-900">
        <Box className="relative flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          {/* Footer Placeholder */}
          <footer className="py-12 bg-gray-50 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-6 text-center text-gray-400 text-xs">
              &copy; 2026 Antigravity Farm Store - Powered by Next.js 16 & Turbopack
            </div>
          </footer>
        </Box>
        <CartDrawer />
      </body>
    </html>
  )
}
