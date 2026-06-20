'use client'

import { useAppStore } from '@/store/app-store'
import { Navbar } from '@/components/tokgames/Navbar'
import { Footer } from '@/components/tokgames/Footer'
import { HomePage } from '@/components/tokgames/HomePage'
import { StorePage } from '@/components/tokgames/StorePage'
import { ProductPage } from '@/components/tokgames/ProductPage'
import { AuthPages } from '@/components/tokgames/AuthPages'
import { OrdersPage } from '@/components/tokgames/OrdersPage'
import { AccountPage } from '@/components/tokgames/AccountPage'
import { AdminPanel } from '@/components/tokgames/AdminPanel'
import { CartPage } from '@/components/tokgames/CartPage'
import { useEffect } from 'react'

export default function Home() {
  const { currentPage, language } = useAppStore()

  // Seed database on first load
  useEffect(() => {
    fetch('/api/seed', { method: 'POST' }).catch(() => {})
  }, [])

  // Set document direction
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = language
  }, [language])

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />
      case 'store':
        return <StorePage />
      case 'product':
        return <ProductPage />
      case 'login':
      case 'register':
      case 'forgot-password':
        return <AuthPages />
      case 'orders':
        return <OrdersPage />
      case 'account':
        return <AccountPage />
      case 'admin':
        return <AdminPanel />
      case 'cart':
      case 'checkout':
        return <CartPage />
      case 'affiliate':
        return <AccountPage />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A]">
      <Navbar />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  )
}
