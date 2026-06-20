'use client'

import { useAppStore } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  Gamepad2,
  Clock,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
  Shield,
  Zap,
  Copy,
  Check,
  Star,
  Tag,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { toast } from '@/hooks/use-toast'

interface Product {
  id: string
  name: string
  nameEn: string
  description?: string
  descriptionEn?: string
  price: number
  priceEgp: number
  image?: string
  activationTime?: string
  featured: boolean
  salesCount: number
  category: { id: string; name: string; nameEn: string; slug: string; icon?: string }
}

export function ProductPage() {
  const { language, selectedProductId, navigate, addToCart } = useAppStore()
  const t = (ar: string, en: string) => language === 'ar' ? ar : en
  const dir = language === 'ar' ? 'rtl' : 'ltr'

  const [product, setProduct] = useState<Product | null>(null)
  const [couponCode, setCouponCode] = useState('')
  const [couponValid, setCouponValid] = useState<{ valid: boolean; discount: number } | null>(null)
  const [buying, setBuying] = useState(false)

  useEffect(() => {
    if (selectedProductId) {
      fetch(`/api/products?id=${selectedProductId}`).then(r => r.json()).then((products: Product[]) => {
        const found = products.find((p: Product) => p.id === selectedProductId)
        setProduct(found || null)
      })
    }
  }, [selectedProductId])

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]" dir={dir}>
        <div className="text-center">
          <Gamepad2 className="w-16 h-16 text-gray-700 mx-auto mb-4 animate-pulse" />
          <p className="text-gray-500">{t('جاري تحميل المنتج...', 'Loading product...')}</p>
        </div>
      </div>
    )
  }

  const finalPrice = couponValid?.valid ? product.price * (1 - couponValid.discount / 100) : product.price
  const finalPriceEgp = couponValid?.valid ? product.priceEgp * (1 - couponValid.discount / 100) : product.priceEgp

  const handleApplyCoupon = async () => {
    if (!couponCode) return
    try {
      const res = await fetch('/api/coupons')
      const coupons = await res.json()
      const coupon = coupons.find((c: any) => c.code === couponCode.toUpperCase() && c.active)
      if (coupon) {
        setCouponValid({ valid: true, discount: coupon.discount })
        toast({ title: t(`كوبون صالح! خصم ${coupon.discount}%`, `Valid coupon! ${coupon.discount}% off`) })
      } else {
        setCouponValid({ valid: false, discount: 0 })
        toast({ title: t('كوبون غير صالح', 'Invalid coupon'), variant: 'destructive' })
      }
    } catch {
      toast({ title: t('حدث خطأ', 'An error occurred'), variant: 'destructive' })
    }
  }

  const handleBuy = () => {
    setBuying(true)
    addToCart(product.id)
    setTimeout(() => {
      setBuying(false)
      navigate('cart')
    }, 500)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" dir={dir}>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <button onClick={() => navigate('home')} className="hover:text-[#F97316] transition-colors">
          {t('الرئيسية', 'Home')}
        </button>
        <ChevronLeft className="w-4 h-4" />
        <button onClick={() => navigate('store')} className="hover:text-[#F97316] transition-colors">
          {t('المتجر', 'Store')}
        </button>
        <ChevronLeft className="w-4 h-4" />
        <span className="text-gray-400">{t(product.category.name, product.category.nameEn)}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="relative">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-[#1A1A2E] to-[#0F1B2D] flex items-center justify-center">
            <Gamepad2 className="w-32 h-32 text-[#F97316]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/50 to-transparent" />
            {product.featured && (
              <Badge className="absolute top-4 right-4 bg-[#F97316]/90 text-white border-0">
                <Star className="w-3 h-3 mr-1" />
                {t('مميز', 'Featured')}
              </Badge>
            )}
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <Badge className="mb-3 bg-[#F97316]/10 text-[#F97316] border-[#F97316]/20">
              {product.category.icon} {t(product.category.name, product.category.nameEn)}
            </Badge>
            <h1 className="text-3xl font-bold mb-2">{t(product.name, product.nameEn)}</h1>
            <p className="text-gray-400 leading-relaxed">
              {product.description && t(product.description, product.descriptionEn || '')}
            </p>
          </div>

          <Separator className="bg-white/5" />

          {/* Price */}
          <div className="space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-[#F97316]">${finalPrice.toFixed(2)}</span>
              <span className="text-lg text-gray-400">{finalPriceEgp.toFixed(0)} {t('ج.م', 'EGP')}</span>
            </div>
            {couponValid?.valid && (
              <div className="flex items-center gap-2 text-sm text-green-400">
                <Tag className="w-4 h-4" />
                <span>{t(`خصم ${couponValid.discount}% مطبق`, `${couponValid.discount}% discount applied`)}</span>
                <span className="line-through text-gray-600">${product.price.toFixed(2)}</span>
              </div>
            )}
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="bg-[#111] border-white/5">
              <CardContent className="p-4 flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#F97316]" />
                <div>
                  <span className="text-xs text-gray-500 block">{t('مدة التفعيل', 'Activation Time')}</span>
                  <span className="text-sm font-medium">{product.activationTime || t('فوري', 'Instant')}</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-[#111] border-white/5">
              <CardContent className="p-4 flex items-center gap-3">
                <Shield className="w-5 h-5 text-[#F97316]" />
                <div>
                  <span className="text-xs text-gray-500 block">{t('الضمان', 'Guarantee')}</span>
                  <span className="text-sm font-medium">{t('ضمان كامل', 'Full Guarantee')}</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-[#111] border-white/5">
              <CardContent className="p-4 flex items-center gap-3">
                <Zap className="w-5 h-5 text-[#F97316]" />
                <div>
                  <span className="text-xs text-gray-500 block">{t('التوصيل', 'Delivery')}</span>
                  <span className="text-sm font-medium">{t('إلكتروني فوري', 'Instant Digital')}</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-[#111] border-white/5">
              <CardContent className="p-4 flex items-center gap-3">
                <ShoppingCart className="w-5 h-5 text-[#F97316]" />
                <div>
                  <span className="text-xs text-gray-500 block">{t('المبيعات', 'Sales')}</span>
                  <span className="text-sm font-medium">{product.salesCount}+</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Coupon */}
          <div className="flex gap-2">
            <input
              value={couponCode}
              onChange={(e) => { setCouponCode(e.target.value); setCouponValid(null) }}
              placeholder={t('كود الخصم', 'Coupon code')}
              className="flex-1 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-gray-500 text-sm"
            />
            <Button
              onClick={handleApplyCoupon}
              variant="outline"
              className="border-[#F97316]/30 text-[#F97316] hover:bg-[#F97316]/10"
            >
              {t('تطبيق', 'Apply')}
            </Button>
          </div>

          {/* Buy Button */}
          <Button
            onClick={handleBuy}
            disabled={buying}
            className="w-full bg-[#F97316] hover:bg-[#EA580C] text-white font-bold py-7 text-lg glow-orange-sm"
            size="lg"
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            {buying ? t('جاري الإضافة...', 'Adding...') : t('شراء الآن', 'Buy Now')}
          </Button>

          {/* Delivery Info */}
          <Card className="bg-[#0F1B2D]/50 border-[#F97316]/10">
            <CardContent className="p-4">
              <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#F97316]" />
                {t('كيف يعمل التسليم؟', 'How does delivery work?')}
              </h4>
              <ul className="text-xs text-gray-400 space-y-1.5">
                <li className="flex items-center gap-2">
                  <Check className="w-3 h-3 text-green-400" />
                  {t('بعد تأكيد الدفع، يتم إرسال الكود تلقائياً', 'After payment confirmation, the code is sent automatically')}
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3 h-3 text-green-400" />
                  {t('الكود يظهر في حسابك على الموقع', 'The code appears in your account on the website')}
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3 h-3 text-green-400" />
                  {t('تصلك رسالة تأكيد على البريد الإلكتروني', 'You receive a confirmation email')}
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
