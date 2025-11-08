import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/components/providers/AuthProvider'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Listing NG - Buy & Sell Anything in Nigeria',
  description: 'Nigeria\'s leading classifieds marketplace. Buy and sell cars, properties, electronics, and more.',
  keywords: 'classifieds, Nigeria, buy, sell, marketplace, ads',
  openGraph: {
    title: 'Listing NG - Buy & Sell Anything in Nigeria',
    description: 'Nigeria\'s leading classifieds marketplace',
    url: 'https://listing.ng',
    siteName: 'Listing NG',
    locale: 'en_NG',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  )
}
