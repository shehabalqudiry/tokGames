'use client'

import { useAppStore } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  ShoppingCart,
  Clock,
  CheckCircle2,
  XCircle,
  Copy,
  Package,
  Gamepad2,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { toast } from '@/hooks/use-toast'

interface Order {
  id: string
  status: string
  paymentMethod?: string
  totalUsd: number
  totalEgp: number
  discount: number
  couponCode?: string
  createdAt: string
  items: { id: string; productId: string; quantity: number; price: number; priceEgp: number; product: { name: string; nameEn: string } }[]
}

export function OrdersPage() {
  const { language, isAuthenticated, navigate } = useAppStore()
  const t = (ar: string, en: string) => language === 'ar' ? ar : en
  const dir = language === 'ar' ? 'rtl' : 'ltr'

  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    fetch('/api/orders').then(r => r.json()).then(setOrders)
  }, [])

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4" dir={dir}>
        <ShoppingCart className="w-16 h-16 text-gray-700" />
        <h2 className="text-xl font-semibold text-gray-400">{t('يرجى تسجيل الدخول أولاً', 'Please sign in first')}</h2>
        <Button onClick={() => navigate('login')} className="bg-[#F97316] hover:bg-[#EA580C] text-white">
          {t('تسجيل الدخول', 'Sign In')}
        </Button>
      </div>
    )
  }

  const statusConfig: Record<string, { label: string; labelEn: string; color: string; icon: any }> = {
    pending: { label: 'قيد الانتظار', labelEn: 'Pending', color: 'bg-yellow-500/10 text-yellow-500', icon: Clock },
    paid: { label: 'مدفوع', labelEn: 'Paid', color: 'bg-blue-500/10 text-blue-500', icon: CheckCircle2 },
    delivered: { label: 'تم التسليم', labelEn: 'Delivered', color: 'bg-green-500/10 text-green-500', icon: CheckCircle2 },
    cancelled: { label: 'ملغي', labelEn: 'Cancelled', color: 'bg-red-500/10 text-red-500', icon: XCircle },
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" dir={dir}>
      <div className="flex items-center gap-3 mb-8">
        <Package className="w-7 h-7 text-[#F97316]" />
        <div>
          <h1 className="text-3xl font-bold">{t('طلباتي', 'My Orders')}</h1>
          <p className="text-gray-500 text-sm">{t('تتبع جميع طلباتك وأكوادك', 'Track all your orders and codes')}</p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <ShoppingCart className="w-16 h-16 text-gray-700 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-400">{t('لا توجد طلبات بعد', 'No orders yet')}</h3>
          <p className="text-sm text-gray-600 mt-1">{t('ابدأ التسوق الآن!', 'Start shopping now!')}</p>
          <Button onClick={() => navigate('store')} className="mt-4 bg-[#F97316] hover:bg-[#EA580C] text-white">
            {t('تصفح المتجر', 'Browse Store')}
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const config = statusConfig[order.status] || statusConfig.pending
            const StatusIcon = config.icon
            return (
              <Card key={order.id} className="bg-[#111] border-white/5 overflow-hidden">
                {/* Order Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-[#0A0A0A]/50">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-mono text-gray-500">#{order.id.slice(-8)}</span>
                    <Badge className={`${config.color} border-0`}>
                      <StatusIcon className="w-3 h-3 mr-1" />
                      {t(config.label, config.labelEn)}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{new Date(order.createdAt).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US')}</span>
                    <span className="font-semibold text-white">
                      ${order.totalUsd.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Order Items */}
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between py-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1A1A2E] to-[#0F1B2D] flex items-center justify-center">
                            <Gamepad2 className="w-5 h-5 text-[#F97316]/30" />
                          </div>
                          <div>
                            <span className="text-sm font-medium">{t(item.product.name, item.product.nameEn)}</span>
                            <span className="block text-xs text-gray-500">x{item.quantity}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-semibold text-[#F97316]">${item.price.toFixed(2)}</span>
                          <span className="block text-xs text-gray-400">{item.priceEgp} {t('ج.م', 'EGP')}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Delivered Code */}
                  {order.status === 'delivered' && (
                    <div className="mt-4 p-3 rounded-lg bg-green-500/5 border border-green-500/10">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-green-400 font-medium">{t('الكود:', 'Code:')}</span>
                        <div className="flex items-center gap-2">
                          <code className="text-sm font-mono text-green-300 bg-green-500/10 px-3 py-1 rounded">
                            XXXX-XXXX-XXXX
                          </code>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-green-400 hover:text-green-300 hover:bg-green-500/10"
                            onClick={() => {
                              navigator.clipboard.writeText('XXXX-XXXX-XXXX')
                              toast({ title: t('تم نسخ الكود', 'Code copied') })
                            }}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}

                  {order.discount > 0 && (
                    <div className="mt-3 text-xs text-gray-500">
                      {t(`خصم ${order.discount}% - كوبون: ${order.couponCode}`, `Discount ${order.discount}% - Coupon: ${order.couponCode}`)}
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
