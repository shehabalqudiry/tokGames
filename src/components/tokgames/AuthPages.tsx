'use client'

import { useAppStore } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Gamepad2,
  ChevronLeft,
  ChevronRight,
  Shield,
} from 'lucide-react'
import { useState } from 'react'
import { toast } from '@/hooks/use-toast'

export function AuthPages() {
  const { language, currentPage, navigate } = useAppStore()
  const t = (ar: string, en: string) => language === 'ar' ? ar : en
  const dir = language === 'ar' ? 'rtl' : 'ltr'

  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email === 'admin@tokgames.com' && password === 'admin123') {
      useAppStore.getState().setAuth({ id: '1', name: 'مدير الموقع', email, role: 'admin' })
      toast({ title: t('تم تسجيل الدخول بنجاح', 'Login successful') })
      navigate('home')
    } else if (email && password) {
      useAppStore.getState().setAuth({ id: '2', name: name || 'مستخدم', email, role: 'customer' })
      toast({ title: t('تم تسجيل الدخول بنجاح', 'Login successful') })
      navigate('home')
    } else {
      toast({ title: t('يرجى إدخال البيانات', 'Please enter your credentials'), variant: 'destructive' })
    }
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    if (name && email && password) {
      useAppStore.getState().setAuth({ id: '3', name, email, role: 'customer' })
      toast({ title: t('تم إنشاء الحساب بنجاح', 'Account created successfully') })
      navigate('home')
    } else {
      toast({ title: t('يرجى ملء جميع البيانات', 'Please fill all fields'), variant: 'destructive' })
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4" dir={dir}>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Gamepad2 className="w-10 h-10 text-[#F97316]" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-[#F97316] to-[#FFB800] bg-clip-text text-transparent">
            TokGames
          </h1>
        </div>

        <Card className="bg-[#111] border-white/5">
          <CardContent className="p-6">
            {currentPage === 'login' && (
              <>
                <h2 className="text-xl font-bold mb-1">{t('تسجيل الدخول', 'Sign In')}</h2>
                <p className="text-sm text-gray-500 mb-6">{t('أدخل بياناتك للوصول لحسابك', 'Enter your credentials to access your account')}</p>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-400">{t('البريد الإلكتروني', 'Email')}</Label>
                    <div className="relative">
                      <Mail className="absolute top-1/2 -translate-y-1/2 right-3 w-4 h-4 text-gray-500" />
                      <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t('example@email.com', 'example@email.com')}
                        className="bg-white/5 border-white/10 text-white placeholder:text-gray-600 pr-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm text-gray-400">{t('كلمة المرور', 'Password')}</Label>
                    <div className="relative">
                      <Lock className="absolute top-1/2 -translate-y-1/2 right-3 w-4 h-4 text-gray-500" />
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="bg-white/5 border-white/10 text-white placeholder:text-gray-600 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-500 hover:text-gray-300"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-sm text-gray-400">
                      <input type="checkbox" className="rounded border-white/20 bg-white/5" />
                      {t('تذكرني', 'Remember me')}
                    </label>
                    <button
                      type="button"
                      onClick={() => navigate('forgot-password')}
                      className="text-sm text-[#F97316] hover:text-[#FFB800]"
                    >
                      {t('نسيت كلمة المرور؟', 'Forgot password?')}
                    </button>
                  </div>

                  <Button type="submit" className="w-full bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold py-6 glow-orange-sm">
                    {t('تسجيل الدخول', 'Sign In')}
                  </Button>
                </form>

                <div className="mt-6 text-center">
                  <span className="text-sm text-gray-500">{t('ليس لديك حساب؟', "Don't have an account?")} </span>
                  <button onClick={() => navigate('register')} className="text-sm text-[#F97316] hover:text-[#FFB800] font-medium">
                    {t('إنشاء حساب', 'Create account')}
                  </button>
                </div>
              </>
            )}

            {currentPage === 'register' && (
              <>
                <h2 className="text-xl font-bold mb-1">{t('إنشاء حساب جديد', 'Create Account')}</h2>
                <p className="text-sm text-gray-500 mb-6">{t('سجل الآن واستمتع بأفضل العروض', 'Register now and enjoy the best offers')}</p>

                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-400">{t('الاسم الكامل', 'Full Name')}</Label>
                    <div className="relative">
                      <User className="absolute top-1/2 -translate-y-1/2 right-3 w-4 h-4 text-gray-500" />
                      <Input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t('أحمد محمد', 'Ahmed Mohamed')}
                        className="bg-white/5 border-white/10 text-white placeholder:text-gray-600 pr-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm text-gray-400">{t('البريد الإلكتروني', 'Email')}</Label>
                    <div className="relative">
                      <Mail className="absolute top-1/2 -translate-y-1/2 right-3 w-4 h-4 text-gray-500" />
                      <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t('example@email.com', 'example@email.com')}
                        className="bg-white/5 border-white/10 text-white placeholder:text-gray-600 pr-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm text-gray-400">{t('كلمة المرور', 'Password')}</Label>
                    <div className="relative">
                      <Lock className="absolute top-1/2 -translate-y-1/2 right-3 w-4 h-4 text-gray-500" />
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="bg-white/5 border-white/10 text-white placeholder:text-gray-600 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute top-1/2 -translate-y-1/2 left-3 text-gray-500 hover:text-gray-300"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <Button type="submit" className="w-full bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold py-6 glow-orange-sm">
                    {t('إنشاء الحساب', 'Create Account')}
                  </Button>
                </form>

                <div className="mt-6 text-center">
                  <span className="text-sm text-gray-500">{t('لديك حساب بالفعل؟', 'Already have an account?')} </span>
                  <button onClick={() => navigate('login')} className="text-sm text-[#F97316] hover:text-[#FFB800] font-medium">
                    {t('تسجيل الدخول', 'Sign In')}
                  </button>
                </div>
              </>
            )}

            {currentPage === 'forgot-password' && (
              <>
                <h2 className="text-xl font-bold mb-1">{t('استعادة كلمة المرور', 'Reset Password')}</h2>
                <p className="text-sm text-gray-500 mb-6">{t('أدخل بريدك الإلكتروني وسنرسل لك رابط الاستعادة', 'Enter your email and we\'ll send you a reset link')}</p>

                <form onSubmit={(e) => { e.preventDefault(); toast({ title: t('تم إرسال رابط الاستعادة', 'Reset link sent') }); navigate('login') }} className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-400">{t('البريد الإلكتروني', 'Email')}</Label>
                    <div className="relative">
                      <Mail className="absolute top-1/2 -translate-y-1/2 right-3 w-4 h-4 text-gray-500" />
                      <Input
                        type="email"
                        placeholder={t('example@email.com', 'example@email.com')}
                        className="bg-white/5 border-white/10 text-white placeholder:text-gray-600 pr-10"
                      />
                    </div>
                  </div>

                  <Button type="submit" className="w-full bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold py-6 glow-orange-sm">
                    {t('إرسال رابط الاستعادة', 'Send Reset Link')}
                  </Button>
                </form>

                <div className="mt-6 text-center">
                  <button onClick={() => navigate('login')} className="text-sm text-[#F97316] hover:text-[#FFB800] font-medium">
                    {language === 'ar' ? <ChevronRight className="w-4 h-4 inline ml-1" /> : <ChevronLeft className="w-4 h-4 inline mr-1" />}
                    {t('العودة لتسجيل الدخول', 'Back to sign in')}
                  </button>
                </div>
              </>
            )}

            <Separator className="my-6 bg-white/5" />

            <div className="text-center">
              <p className="text-xs text-gray-600 flex items-center justify-center gap-1">
                <Shield className="w-3 h-3" />
                {t('جميع البيانات مشفرة ومحمية', 'All data is encrypted and protected')}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
