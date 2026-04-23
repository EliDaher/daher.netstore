import './globals.css'
import type { Metadata } from 'next'
import { Space_Grotesk, Tajawal } from 'next/font/google'

import { LanguageProvider } from '@/components/store/language-provider'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  weight: ['400', '500', '700'],
})

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  variable: '--font-tajawal',
  weight: ['400', '500', '700'],
})

export const metadata: Metadata = {
  title: 'Daher.Net Store Platform',
  description:
    'Modern Daher.Net storefront for internet products, security systems, and programming services.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} ${tajawal.variable}`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
