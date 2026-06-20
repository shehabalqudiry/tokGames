'use client'

import { useAppStore } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import {
  ShoppingCart,
  Trash2,
  Gamepad2,
  CreditCard,
  Shield,
  ChevronLeft,
  ChevronRight,
  Tag,
  CheckCircle2,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { toast } from '@/hooks/use-toast'

interface Product {
  id: string
  name: string
  nameEn: string
  price: number
  priceEgp: number
  activationTime?: string
  category: { name: string; nameEn: string; slug: string; icon?: string }
}

export function CartPage() {
  const { language, cart, navigate, removeFromCart, clearCart, isAuthenticated } = useAppStore()
  const t = (ar: string, en: string) => language === 'ar' ? ar : en
  const dir = language === 'ar' ? 'rtl' : 'ltr'

  const [products, setProducts] = useState<Product[]>([])
  const [couponCode, setCouponCode] = useState('')
  const [discount, setDiscount] = useState(0)
  const [paymentMethod, setPaymentMethod] = useState('')
  const [paymentMethods, setPaymentMethods] = useState<any[]>([])

  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then((allProducts: Product[]) => {
      const cartProducts = allProducts.filter((p: Product) => cart.some(c => c.productId === p.id))
      setProducts(cartProducts)
    })
    fetch('/api/categories').then(r => r.json()).then(() => {
      setPaymentMethods([
        { id: '1', name: 'فودافون كاش', nameEn: 'Vodafone Cash', type: 'egypt', icon: '📱' },
        { id: '2', name: 'إنستا باي', nameEn: 'InstaPay', type: 'egypt', icon: '💳' },
        { id: '3', name: 'تحويل بنكي', nameEn: 'Bank Transfer', type: 'egypt', icon: '🏦' },
        { id: '4', name: 'باي بال', nameEn: 'PayPal', type: 'international', icon: '🅿️' },
        { id: '5', name: 'USDT', nameEn: 'USDT (Tether)', type: 'international', icon: '₮' },
      ])
    })
  }, [cart])

  const totalUsd = products.reduce((sum, p) => sum + p.price, 0)
  const totalEgp = products.reduce((sum, p) => sum + p.priceEgp, 0)
  const finalUsd = totalUsd * (1 - discount / 100)
  const finalEgp = totalEgp * (1 - discount / 100)

  const handleApplyCoupon = async () => {
    try {
      const res = await fetch('/api/coupons')
      const coupons = await res.json()
      const coupon = coupons.find((c: any) => c.code === couponCode.toUpperCase() && c.active)
      if (coupon) {
        setDiscount(coupon.discount)
        toast({ title: t(`خصم ${coupon.discount}% مطبق!`, `${coupon.discount}% discount applied!`) })
      } else {
        toast({ title: t('كوبون غير صالح', 'Invalid coupon'), variant: 'destructive' })
      }
    } catch {
      toast({ title: t('حدث خطأ', 'An error occurred'), variant: 'destructive' })
    }
  }

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      toast({ title: t('يرجى تسجيل الدخول أولاً', 'Please sign in first'), variant: 'destructive' })
      navigate('login')
      return
    }
    if (!paymentMethod) {
      toast({ title: t('اختر طريقة الدفع', 'Select payment method'), variant: 'destructive' })
      return
    }

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: '1',
          paymentMethod,
          totalUsd: finalUsd,
          totalEgp: finalEgp,
          couponCode: couponCode || undefined,
          items: products.map(p => ({
            productId: p.id,
            quantity: 1,
            price: p.price,
            priceEgp: p.priceEgp,
          })),
        }),
      })

      if (res.ok) {
        toast({ title: t('تم إنشاء الطلب بنجاح!', 'Order created successfully!') })
        clearCart()
        navigate('orders')
      }
    } catch {
      toast({ title: t('حدث خطأ', 'An error occurred'), variant: 'destructive' })
    }
  }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4" dir={dir}>
        <ShoppingCart className="w-16 h-16 text-gray-700" />
        <h2 className="text-xl font-semibold text-gray-400">{t('السلة فارغة', 'Cart is empty')}</h2>
        <Button onClick={() => navigate('store')} className="bg-[#F97316] hover:bg-[#EA580C] text-white">
          {t('تصفح المتجر', 'Browse Store')}
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" dir={dir}>
      <div className="flex items-center gap-3 mb-8">
        <ShoppingCart className="w-7 h-7 text-[#F97316]" />
        <div>
          <h1 className="text-3xl font-bold">{t('سلة التسوق', 'Shopping Cart')}</h1>
          <p className="text-gray-500 text-sm">{t(`${cart.length} منتج في السلة`, `${cart.length} items in cart`)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {products.map((product) => (
            <Card key={product.id} className="bg-[#111] border-white/5">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-16 h-16 shrink-0 bg-gradient-to-br from-[#1A1A2E] to-[#0F1B2D] rounded-lg flex items-center justify-center">
                  <Gamepad2 className="w-7 h-7 text-[#F97316]/30" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm">{t(product.name, product.nameEn)}</h3>
                  <p className="text-xs text-gray-500">{t(product.category.name, product.category.nameEn)}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-lg font-bold text-[#F97316]">${product.price.toFixed(2)}</span>
                  <span className="block text-xs text-gray-400">{product.priceEgp} {t('ج.م', 'EGP')}</span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 text-red-500 hover:text-red-400 hover:bg-red-500/10"
                  onClick={() => removeFromCart(product.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Checkout Summary */}
        <div className="space-y-4">
          <Card className="bg-[#111] border-white/5">
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold">{t('ملخص الطلب', 'Order Summary')}</h3>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">{t('المجموع الفرعي', 'Subtotal')}</span>
                  <span>${totalUsd.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>{t('الخصم', 'Discount')} ({discount}%)</span>
                    <span>-${(totalUsd * discount / 100).toFixed(2)}</span>
                  </div>
                )}
                <Separator className="bg-white/5" />
                <div className="flex justify-between font-semibold text-lg">
                  <span>{t('الإجمالي', 'Total')}</span>
                  <span className="text-[#F97316]">${finalUsd.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>{t('بالجنيه المصري', 'In EGP')}</span>
                  <span>{finalEgp.toFixed(0)} {t('ج.م', 'EGP')}</span>
                </div>
              </div>

              {/* Coupon */}
              <div className="flex gap-2">
                <Input
                  value={couponCode}
                  onChange={(e) => { setCouponCode(e.target.value); setDiscount(0) }}
                  placeholder={t('كود الخصم', 'Coupon code')}
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-600 text-sm"
                />
                <Button
                  variant="outline"
                  onClick={handleApplyCoupon}
                  className="border-[#F97316]/30 text-[#F97316] hover:bg-[#F97316]/10 shrink-0"
                >
                  <Tag className="w-4 h-4" />
                </Button>
              </div>

              <Separator className="bg-white/5" />

              {/* Payment Methods */}
              <div>
                <h4 className="text-sm font-medium mb-3">{t('طرق الدفع', 'Payment Methods')}</h4>

                <div className="mb-3">
                  <span className="text-xs text-gray-500 block mb-2">{t('مصر', 'Egypt')}</span>
                  <div className="grid grid-cols-3 gap-2">
                    {paymentMethods.filter(p => p.type === 'egypt').map((pm) => (
                      <button
                        key={pm.id}
                        onClick={() => setPaymentMethod(pm.nameEn)}
                        className={`p-2 rounded-lg border text-center text-xs transition-colors ${
                          paymentMethod === pm.nameEn
                            ? 'border-[#F97316] bg-[#F97316]/10 text-[#F97316]'
                            : 'border-white/10 text-gray-400 hover:border-white/20'
                        }`}
                      >
                        <span className="block text-lg mb-1">{pm.icon}</span>
                        {t(pm.name, pm.nameEn)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs text-gray-500 block mb-2">{t('دولي', 'International')}</span>
                  <div className="grid grid-cols-2 gap-2">
                    {paymentMethods.filter(p => p.type === 'international').map((pm) => (
                      <button
                        key={pm.id}
                        onClick={() => setPaymentMethod(pm.nameEn)}
                        className={`p-2 rounded-lg border text-center text-xs transition-colors ${
                          paymentMethod === pm.nameEn
                            ? 'border-[#F97316] bg-[#F97316]/10 text-[#F97316]'
                            : 'border-white/10 text-gray-400 hover:border-white/20'
                        }`}
                      >
                        <span className="block text-lg mb-1">{pm.icon}</span>
                        {t(pm.name, pm.nameEn)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <Button
                onClick={handleCheckout}
                className="w-full bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold py-6 glow-orange-sm"
                size="lg"
              >
                <CreditCard className="w-5 h-5 mr-2" />
                {t('إتمام الشراء', 'Complete Purchase')}
              </Button>

              <div className="flex items-center justify-center gap-1 text-xs text-gray-600">
                <Shield className="w-3 h-3" />
                {t('دفع آمن ومشفر', 'Secure & encrypted payment')}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
