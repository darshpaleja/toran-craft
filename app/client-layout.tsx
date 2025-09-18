"use client"
// <CHANGE> Added Playfair Display for headings as per design brief
import { Playfair_Display } from "next/font/google"
// <CHANGE> Added CartProvider import
import { CartProvider } from "@/lib/cart-context"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import "./globals.css"
import type React from "react"

// <CHANGE> Added Playfair Display font configuration
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const searchParams = useSearchParams()

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CartProvider>{children}</CartProvider>
    </Suspense>
  )
}
