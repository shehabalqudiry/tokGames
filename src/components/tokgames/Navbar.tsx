'use client'

import Link from 'next/link'
import { useAppStore } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { Badge } from '@/components/ui/badge'
import {
  Gamepad2,
  ShoppingCart,
  User,
  Menu,
  Globe,
  Search,
  Shield,
  Zap,
} from 'lucide-react'
import { useState } from 'react'
import { Input } from '@/components/ui/input'

const navLinks = [
  { page: 'home' as const, label: 'الرئيسية', labelEn: 'Home', icon: Zap },
  { page: 'store' as const, label: 'المتجر', labelEn: 'Store', icon: Gamepad2 },
  { page: 'orders' as const, label: 'طلباتي', labelEn: 'Orders', icon: ShoppingCart },
  { page: 'account' as const, label: 'حسابي', labelEn: 'Account', icon: User },
]

export function Navbar() {
  const { navigate, language, toggleLanguage, isAuthenticated, cart, isAdmin, searchQuery, setSearchQuery } = useAppStore()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const t = (ar: string, en: string) => language === 'ar' ? ar : en
  const dir = language === 'ar' ? 'rtl' : 'ltr'

  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-[#0A0A0A]/95 backdrop-blur-xl" dir={dir}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate('home')}
          >
            <div className="relative">
              <Gamepad2 className="w-8 h-8 text-[#F97316]" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#F97316] rounded-full animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold bg-gradient-to-r from-[#F97316] to-[#FFB800] bg-clip-text text-transparent">
                TokGames
              </span>
              <span className="text-[10px] text-gray-500 -mt-1">
                {t('متجر الألعاب الرقمي', 'Digital Game Store')}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => navigate(link.page)}
                className="relative px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5 group"
              >
                <span>{t(link.label, link.labelEn)}</span>
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#F97316] transition-all group-hover:w-3/4 rounded-full" />
              </button>
            ))}
            {isAdmin && (
              <button
                onClick={() => navigate('admin')}
                className="px-4 py-2 text-sm font-medium text-[#F97316] hover:text-[#FFB800] transition-colors rounded-lg hover:bg-[#F97316]/10"
              >
                {t('لوحة التحكم', 'Admin Panel')}
              </button>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            {searchOpen ? (
              <div className="hidden md:flex items-center gap-2">
                <Input
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    if (e.target.value) navigate('store')
                  }}
                  placeholder={t('ابحث عن منتج...', 'Search products...')}
                  className="w-48 h-9 bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                  autoFocus
                  onBlur={() => { if (!searchQuery) setSearchOpen(false) }}
                />
              </div>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                className="hidden md:flex text-gray-400 hover:text-white hover:bg-white/5"
                onClick={() => setSearchOpen(true)}
              >
                <Search className="w-5 h-5" />
              </Button>
            )}

            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-400 hover:text-white hover:bg-white/5"
              onClick={toggleLanguage}
            >
              <Globe className="w-4 h-4" />
            </Button>

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              className="relative text-gray-400 hover:text-white hover:bg-white/5"
              onClick={() => navigate('cart')}
            >
              <ShoppingCart className="w-5 h-5" />
              {cart.length > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-[#F97316] text-white text-[10px] border-0">
                  {cart.length}
                </Badge>
              )}
            </Button>

            {/* Auth */}
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-400 hover:text-white hover:bg-white/5"
              onClick={() => navigate(isAuthenticated ? 'account' : 'login')}
            >
              <User className="w-5 h-5" />
            </Button>

            {/* Mobile Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden text-gray-400 hover:text-white">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side={language === 'ar' ? 'right' : 'left'} className="w-72 bg-[#0A0A0A] border-white/10">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col gap-2 mt-8" dir={dir}>
                  <div className="flex items-center gap-2 mb-6 px-2">
                    <Gamepad2 className="w-6 h-6 text-[#F97316]" />
                    <span className="text-lg font-bold bg-gradient-to-r from-[#F97316] to-[#FFB800] bg-clip-text text-transparent">
                      TokGames
                    </span>
                  </div>

                  {/* Mobile Search */}
                  <div className="px-2 mb-4">
                    <Input
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value)
                        if (e.target.value) {
                          navigate('store')
                          setMobileOpen(false)
                        }
                      }}
                      placeholder={t('ابحث عن منتج...', 'Search products...')}
                      className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                    />
                  </div>

                  {navLinks.map((link) => (
                    <button
                      key={link.page}
                      onClick={() => {
                        navigate(link.page)
                        setMobileOpen(false)
                      }}
                      className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                    >
                      <link.icon className="w-5 h-5" />
                      <span>{t(link.label, link.labelEn)}</span>
                    </button>
                  ))}
                  {isAdmin && (
                    <button
                      onClick={() => {
                        navigate('admin')
                        setMobileOpen(false)
                      }}
                      className="flex items-center gap-3 px-4 py-3 text-[#F97316] hover:bg-[#F97316]/10 rounded-lg transition-colors"
                    >
                      <Shield className="w-5 h-5" />
                      <span>{t('لوحة التحكم', 'Admin Panel')}</span>
                    </button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
