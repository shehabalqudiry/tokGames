'use client'

import { useAppStore } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import {
  User,
  Mail,
  Phone,
  Shield,
  Package,
  LogOut,
  Gamepad2,
  Copy,
  Clock,
  CheckCircle2,
  Settings,
  Wallet,
} from 'lucide-react'
import { toast } from '@/hooks/use-toast'

export function AccountPage() {
  const { language, user, isAuthenticated, navigate, setAuth } = useAppStore()
  const t = (ar: string, en: string) => language === 'ar' ? ar : en
  const dir = language === 'ar' ? 'rtl' : 'ltr'

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4" dir={dir}>
        <User className="w-16 h-16 text-gray-700" />
        <h2 className="text-xl font-semibold text-gray-400">{t('يرجى تسجيل الدخول أولاً', 'Please sign in first')}</h2>
        <Button onClick={() => navigate('login')} className="bg-[#F97316] hover:bg-[#EA580C] text-white">
          {t('تسجيل الدخول', 'Sign In')}
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8" dir={dir}>
      <div className="flex items-center gap-3 mb-8">
        <User className="w-7 h-7 text-[#F97316]" />
        <div>
          <h1 className="text-3xl font-bold">{t('حسابي', 'My Account')}</h1>
          <p className="text-gray-500 text-sm">{t('إدارة بياناتك الشخصية والطلبات', 'Manage your personal data and orders')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="md:col-span-1 bg-[#111] border-white/5">
          <CardContent className="p-6 text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#F97316] to-[#FFB800] flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-white">
                {user?.name?.charAt(0) || 'U'}
              </span>
            </div>
            <h2 className="text-lg font-semibold">{user?.name}</h2>
            <p className="text-sm text-gray-500">{user?.email}</p>
            {user?.role === 'admin' && (
              <Badge className="mt-2 bg-[#F97316]/10 text-[#F97316] border-[#F97316]/20">
                <Shield className="w-3 h-3 mr-1" />
                {t('مدير', 'Admin')}
              </Badge>
            )}
            <Separator className="my-4 bg-white/5" />
            <div className="space-y-2">
              <Button
                variant="ghost"
                className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5"
                onClick={() => navigate('orders')}
              >
                <Package className="w-4 h-4 mr-2" />
                {t('طلباتي', 'My Orders')}
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5"
                onClick={() => navigate('affiliate')}
              >
                <Wallet className="w-4 h-4 mr-2" />
                {t('العمولة', 'Affiliate')}
              </Button>
              {user?.role === 'admin' && (
                <Button
                  variant="ghost"
                  className="w-full justify-start text-[#F97316] hover:text-[#FFB800] hover:bg-[#F97316]/10"
                  onClick={() => navigate('admin')}
                >
                  <Settings className="w-4 h-4 mr-2" />
                  {t('لوحة التحكم', 'Admin Panel')}
                </Button>
              )}
              <Separator className="bg-white/5" />
              <Button
                variant="ghost"
                className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-500/10"
                onClick={() => {
                  setAuth(null)
                  navigate('home')
                  toast({ title: t('تم تسجيل الخروج', 'Logged out successfully') })
                }}
              >
                <LogOut className="w-4 h-4 mr-2" />
                {t('تسجيل الخروج', 'Sign Out')}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Personal Info */}
          <Card className="bg-[#111] border-white/5">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-[#F97316]" />
                {t('البيانات الشخصية', 'Personal Information')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs text-gray-500">{t('الاسم', 'Name')}</label>
                  <Input value={user?.name || ''} className="bg-white/5 border-white/10 text-white" readOnly />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-500">{t('البريد الإلكتروني', 'Email')}</label>
                  <Input value={user?.email || ''} className="bg-white/5 border-white/10 text-white" readOnly />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-500">{t('رقم الهاتف', 'Phone')}</label>
                  <Input placeholder={t('+20 xxx xxx xxxx', '+20 xxx xxx xxxx')} className="bg-white/5 border-white/10 text-white placeholder:text-gray-600" />
                </div>
              </div>
              <Button className="mt-4 bg-[#F97316] hover:bg-[#EA580C] text-white">
                {t('حفظ التغييرات', 'Save Changes')}
              </Button>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-[#111] border-white/5">
              <CardContent className="p-4 text-center">
                <Package className="w-8 h-8 text-[#F97316] mx-auto mb-2" />
                <span className="text-2xl font-bold">0</span>
                <span className="block text-xs text-gray-500">{t('إجمالي الطلبات', 'Total Orders')}</span>
              </CardContent>
            </Card>
            <Card className="bg-[#111] border-white/5">
              <CardContent className="p-4 text-center">
                <Wallet className="w-8 h-8 text-[#F97316] mx-auto mb-2" />
                <span className="text-2xl font-bold">$0</span>
                <span className="block text-xs text-gray-500">{t('إجمالي الإنفاق', 'Total Spent')}</span>
              </CardContent>
            </Card>
          </div>

          {/* Affiliate Section */}
          <Card className="bg-[#111] border-white/5">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Wallet className="w-5 h-5 text-[#F97316]" />
                {t('برنامج العمولة', 'Affiliate Program')}
              </h3>
              <p className="text-sm text-gray-400 mb-4">
                {t(
                  'شارك رابطك مع أصدقائك واكسب عمولة على كل عملية شراء!',
                  'Share your link with friends and earn commission on every purchase!'
                )}
              </p>
              <div className="flex gap-2">
                <Input
                  value={`https://tokgames.gg/ref/${user?.id?.slice(-8) || 'xxx'}`}
                  className="bg-white/5 border-white/10 text-white text-sm font-mono"
                  readOnly
                />
                <Button
                  variant="outline"
                  className="border-[#F97316]/30 text-[#F97316] hover:bg-[#F97316]/10 shrink-0"
                  onClick={() => {
                    navigator.clipboard.writeText(`https://tokgames.gg/ref/${user?.id?.slice(-8) || 'xxx'}`)
                    toast({ title: t('تم نسخ الرابط', 'Link copied') })
                  }}
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
