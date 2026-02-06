import React from "react"
import type { Metadata } from 'next'
import { Cairo, Orbitron } from 'next/font/google'

import './globals.css'

const cairo = Cairo({ 
  subsets: ['latin', 'arabic'],
  variable: '--font-cairo'
})
const orbitron = Orbitron({ 
  subsets: ['latin'],
  variable: '--font-orbitron'
})

export const metadata: Metadata = {
  title: 'NAWAR_HASAN PRO - منصة رقمية احترافية',
  description: 'منصة رقمية متكاملة للخدمات البرمجية، المنتجات الرقمية، التعليم، والتوظيف',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${orbitron.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
