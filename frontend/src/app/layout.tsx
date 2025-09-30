import type { Metadata } from 'next'
import { Toaster } from 'react-hot-toast'
import './globals.css'

export const metadata: Metadata = {
  title: 'EcoFriendly Bottle - Sustainable Hydration Solutions',
  description: 'Premium eco-friendly water bottles made from sustainable materials. Reduce plastic waste with our innovative design.',
  keywords: 'eco-friendly, water bottle, sustainable, BPA-free, stainless steel',
  authors: [{ name: 'EcoFriendly Bottle Team' }],
  openGraph: {
    title: 'EcoFriendly Bottle - Sustainable Hydration',
    description: 'Premium eco-friendly water bottles for a sustainable lifestyle',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EcoFriendly Bottle - Sustainable Hydration',
    description: 'Premium eco-friendly water bottles made from sustainable materials',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="font-inter antialiased bg-white">
        {children}
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#10b981',
              color: '#ffffff',
            },
            success: {
              iconTheme: {
                primary: '#ffffff',
                secondary: '#10b981',
              },
            },
          }}
        />
      </body>
  </html>
  )
}
