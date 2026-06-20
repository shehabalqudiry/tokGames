'use client'

import { useAppStore } from '@/store/app-store'
import { Gamepad2, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  const { language, navigate } = useAppStore()
  const t = (ar: string, en: string) => language === 'ar' ? ar : en
  const dir = language === 'ar' ? 'rtl' : 'ltr'

  return (
    <footer className="border-t border-white/5 bg-[#050505]" dir={dir}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-7 h-7 text-[#F97316]" />
              <span className="text-xl font-bold bg-gradient-to-r from-[#F97316] to-[#FFB800] bg-clip-text text-transparent">
                TokGames
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              {t(
                'منصتك الأولى لبيع أكواد وشحنات الألعاب الرقمية بأفضل الأسعار وأسرع خدمة توصيل. نوفر لك كل ما تحتاجه من أكواد ببجي، فري فاير، فالورانت وأكثر.',
                'Your first platform for selling digital game codes and top-ups at the best prices and fastest delivery. We provide everything you need from PUBG, Free Fire, Valorant codes and more.'
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">{t('روابط سريعة', 'Quick Links')}</h3>
            <ul className="space-y-2">
              {[
                { page: 'home' as const, label: t('الرئيسية', 'Home') },
                { page: 'store' as const, label: t('المتجر', 'Store') },
                { page: 'orders' as const, label: t('طلباتي', 'My Orders') },
                { page: 'account' as const, label: t('حسابي', 'Account') },
              ].map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => navigate(link.page)}
                    className="text-sm text-gray-500 hover:text-[#F97316] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Payment Methods */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">{t('طرق الدفع', 'Payment Methods')}</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                t('فودافون كاش', 'Vodafone Cash'),
                t('إنستا باي', 'InstaPay'),
                t('تحويل بنكي', 'Bank Transfer'),
                'PayPal',
                'USDT',
              ].map((method) => (
                <span key={method} className="text-xs px-3 py-1.5 rounded-md bg-white/5 text-gray-400 border border-white/5">
                  {method}
                </span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white">{t('تواصل معنا', 'Contact Us')}</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-gray-500">
                <Mail className="w-4 h-4 text-[#F97316]" />
                support@tokgames.gg
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-500">
                <Phone className="w-4 h-4 text-[#F97316]" />
                +20 100 000 0000
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin className="w-4 h-4 text-[#F97316]" />
                {t('القاهرة، مصر', 'Cairo, Egypt')}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            {t('© 2024 TokGames. جميع الحقوق محفوظة.', '© 2024 TokGames. All rights reserved.')}
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-600">{t('سياسة الخصوصية', 'Privacy Policy')}</span>
            <span className="text-xs text-gray-600">{t('شروط الاستخدام', 'Terms of Service')}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
