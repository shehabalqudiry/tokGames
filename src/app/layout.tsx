import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "TokGames - متجر الألعاب الرقمي | Digital Game Store",
  description: "منصة متخصصة في بيع أكواد وشحنات وأدوات الألعاب الرقمية - ببجي، فري فاير، فالورانت، ستيم وأكثر. شحن فوري وأسعار منافسة.",
  keywords: ["TokGames", "أكواد ألعاب", "شحن ببجي", "UC", "فري فاير", "فالورانت", "ستيم", "بلايستيشن", "game codes", "PUBG", "Free Fire", "Valorant"],
  authors: [{ name: "TokGames" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "TokGames - Digital Game Store",
    description: "Your first platform for digital game codes and top-ups",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  )
}
