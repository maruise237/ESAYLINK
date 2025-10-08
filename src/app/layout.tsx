import './globals.css'
import { Inter } from 'next/font/google'
import { Metadata } from 'next'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'EsayLink - Votre page de liens unique',
  description: 'Créez une page unique regroupant tous vos liens vers vos réseaux sociaux, boutiques en ligne, plateformes de paiement et plus encore.',
  keywords: 'liens, réseaux sociaux, page de liens, Afrique, entrepreneur, créateur de contenu',
  authors: [{ name: 'EsayLink Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0ea5e9',
  openGraph: {
    title: 'EsayLink - Votre page de liens unique',
    description: 'Créez une page unique regroupant tous vos liens vers vos réseaux sociaux, boutiques en ligne, plateformes de paiement et plus encore.',
    type: 'website',
    locale: 'fr_FR',
    alternateLocale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EsayLink - Votre page de liens unique',
    description: 'Créez une page unique regroupant tous vos liens vers vos réseaux sociaux, boutiques en ligne, plateformes de paiement et plus encore.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="h-full">
      <body className={`${inter.className} h-full bg-gray-50 antialiased`}>
        <div className="min-h-full">
          {children}
        </div>
      </body>
    </html>
  )
}