'use client'

import { useAppStore } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  Gamepad2,
  Zap,
  Shield,
  Clock,
  Star,
  ChevronLeft,
  ChevronRight,
  Headphones,
  CreditCard,
  TrendingUp,
  Flame,
  Sparkles,
} from 'lucide-react'
import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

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
  category: { name: string; nameEn: string; slug: string; icon?: string }
}

interface Category {
  id: string
  name: string
  nameEn: string
  slug: string
  icon?: string
  _count?: { products: number }
}

export function HomePage() {
  const { navigate, language, setCategory } = useAppStore()
  const t = (ar: string, en: string) => language === 'ar' ? ar : en
  const dir = language === 'ar' ? 'rtl' : 'ltr'

  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [heroSlide, setHeroSlide] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout>(1 as unknown as NodeJS.Timeout)

  useEffect(() => {
  Promise.all([
    fetch('/api/products?featured=true').then(r => r.json()),
    fetch('/api/categories').then(r => r.json()),
  ]).then(([prods, cats]) => {
    console.log('PRODUCTS:', prods)
    console.log('IS ARRAY:', Array.isArray(prods))

    setProducts(Array.isArray(prods) ? prods : [])
    setCategories(Array.isArray(cats) ? cats : [])
  })
}, [])

  const heroSlides = [
    {
      title: t('أقوى شحنات ببجي', 'Top PUBG Top-ups'),
      subtitle: t('شحن فوري UC بأقل سعر في مصر', 'Instant UC top-up at the lowest price in Egypt'),
      cta: t('تسوق الآن', 'Shop Now'),
      category: 'pubg',
      gradient: 'from-orange-900/40 via-[#0A0A0A] to-[#0F1B2D]',
      icon: '🎯',
    },
    {
      title: t('أكواد فالورانت VP', 'Valorant VP Codes'),
      subtitle: t('احصل على نقاطك فوراً واكسب سكينات جديدة', 'Get your points instantly and unlock new skins'),
      cta: t('اكتشف العروض', 'Discover Offers'),
      category: 'valorant',
      gradient: 'from-red-900/30 via-[#0A0A0A] to-[#1A0A0A]',
      icon: '⚔️',
    },
    {
      title: t('خدمات تيك توك', 'TikTok Services'),
      subtitle: t('متابعين ولايكات حقيقية بحسابك', 'Real followers and likes for your account'),
      cta: t('ابدأ الآن', 'Start Now'),
      category: 'tiktok',
      gradient: 'from-pink-900/30 via-[#0A0A0A] to-[#1A0A2E]',
      icon: '🎵',
    },
  ]

  // Auto-rotate hero
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setHeroSlide(prev => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(intervalRef.current)
  }, [heroSlides.length])

  const featuredProducts = products.slice(0, 8)
  const bestSellers = [...products].sort((a, b) => b.salesCount - a.salesCount).slice(0, 8)

  const features = [
    { icon: Zap, title: t('توصيل فوري', 'Instant Delivery'), desc: t('استلم أكوادك خلال دقائق', 'Receive your codes within minutes') },
    { icon: Shield, title: t('دفع آمن', 'Secure Payment'), desc: t('حماية كاملة لبياناتك المالية', 'Full protection for your financial data') },
    { icon: Headphones, title: t('دعم 24/7', '24/7 Support'), desc: t('فريق دعم متاح على مدار الساعة', 'Support team available around the clock') },
    { icon: CreditCard, title: t('طرق دفع متعددة', 'Multiple Payment Methods'), desc: t('فودافون كاش، إنستا باي، باي بال وأكثر', 'Vodafone Cash, InstaPay, PayPal & more') },
  ]

  return (
    <div className="space-y-16" dir={dir}>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#F97316]/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 pt-8 pb-4">
          <div className="relative rounded-2xl overflow-hidden min-h-[400px] md:min-h-[480px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={heroSlide}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className={`absolute inset-0 bg-gradient-to-br ${heroSlides[heroSlide].gradient} hero-pattern`}
              />
            </AnimatePresence>

            {/* Decorative elements */}
            <div className="absolute top-10 right-10 w-64 h-64 bg-[#F97316]/5 rounded-full blur-3xl" />
            <div className="absolute bottom-10 left-10 w-48 h-48 bg-[#0F1B2D]/20 rounded-full blur-3xl" />

            <div className="relative z-10 flex items-center h-full min-h-[400px] md:min-h-[480px] px-8 md:px-16">
              <div className="max-w-xl">
                <Badge className="mb-4 bg-[#F97316]/10 text-[#F97316] border-[#F97316]/20 hover:bg-[#F97316]/20">
                  <Sparkles className="w-3 h-3 ml-1" />
                  {t('عرض خاص', 'Special Offer')}
                </Badge>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={heroSlide}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                      {heroSlides[heroSlide].title}
                    </h1>
                    <p className="text-lg md:text-xl text-gray-400 mb-8">
                      {heroSlides[heroSlide].subtitle}
                    </p>
                  </motion.div>
                </AnimatePresence>
                <Button
                  onClick={() => setCategory(heroSlides[heroSlide].category)}
                  className="bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold px-8 py-6 text-lg glow-orange-sm"
                  size="lg"
                >
                  {heroSlides[heroSlide].cta}
                  {language === 'ar' ? <ChevronLeft className="w-5 h-5 mr-2" /> : <ChevronRight className="w-5 h-5 ml-2" />}
                </Button>
              </div>

              {/* Slide indicator */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {heroSlides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setHeroSlide(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      i === heroSlide ? 'bg-[#F97316] w-8' : 'bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-6">
          <Gamepad2 className="w-6 h-6 text-[#F97316]" />
          <h2 className="text-2xl font-bold">{t('تصفح الألعاب', 'Browse Games')}</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.slug)}
              className="group relative overflow-hidden rounded-xl border border-white/5 bg-[#111] p-4 text-center card-hover"
            >
              <div className="text-3xl mb-2">{cat.icon}</div>
              <span className="text-sm font-medium text-gray-300 group-hover:text-[#F97316] transition-colors">
                {t(cat.name, cat.nameEn)}
              </span>
              {cat._count && (
                <span className="block text-xs text-gray-600 mt-1">
                  {cat._count.products} {t('منتج', 'products')}
                </span>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#F97316]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Flame className="w-6 h-6 text-[#F97316]" />
            <h2 className="text-2xl font-bold">{t('أحدث العروض', 'Latest Offers')}</h2>
          </div>
          <Button
            variant="ghost"
            className="text-[#F97316] hover:text-[#FFB800] hover:bg-[#F97316]/10"
            onClick={() => navigate('store')}
          >
            {t('عرض الكل', 'View All')}
            {language === 'ar' ? <ChevronLeft className="w-4 h-4 mr-1" /> : <ChevronRight className="w-4 h-4 ml-1" />}
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} language={language} navigate={navigate} />
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-[#F97316]" />
            <h2 className="text-2xl font-bold">{t('الأكثر مبيعاً', 'Best Sellers')}</h2>
          </div>
          <Button
            variant="ghost"
            className="text-[#F97316] hover:text-[#FFB800] hover:bg-[#F97316]/10"
            onClick={() => navigate('store')}
          >
            {t('عرض الكل', 'View All')}
            {language === 'ar' ? <ChevronLeft className="w-4 h-4 mr-1" /> : <ChevronRight className="w-4 h-4 ml-1" />}
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} language={language} navigate={navigate} />
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-6">
          <Star className="w-6 h-6 text-[#F97316]" />
          <h2 className="text-2xl font-bold">{t('لماذا TokGames؟', 'Why TokGames?')}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature) => (
            <Card key={feature.title} className="bg-[#111] border-white/5 card-hover">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 rounded-xl bg-[#F97316]/10 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-7 h-7 text-[#F97316]" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0F1B2D] via-[#1A1A2E] to-[#0F1B2D] p-8 md:p-12">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#F97316]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 text-center max-w-2xl mx-auto">
            <Badge className="mb-4 bg-[#F97316]/10 text-[#F97316] border-[#F97316]/20">
              {t('كوبون خصم', 'Discount Coupon')}
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('استخدم كود TOK10 واحصل على خصم 10%', 'Use code TOK10 and get 10% off')}
            </h2>
            <p className="text-gray-400 mb-8">
              {t('خصم على جميع المنتجات لفترة محدودة!', 'Discount on all products for a limited time!')}
            </p>
            <Button
              onClick={() => navigate('store')}
              className="bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold px-8 py-6 glow-orange-sm"
              size="lg"
            >
              {t('تسوق الآن', 'Shop Now')}
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

function ProductCard({ product, language, navigate }: { product: Product; language: string; navigate: (page: string, id?: string) => void }) {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en

  return (
    <Card
      className="bg-[#111] border-white/5 card-hover cursor-pointer group overflow-hidden"
      onClick={() => navigate('product', product.id)}
    >
      {/* Product image placeholder */}
      <div className="relative h-40 bg-gradient-to-br from-[#1A1A2E] to-[#0F1B2D] flex items-center justify-center overflow-hidden">
        <Gamepad2 className="w-12 h-12 text-[#F97316]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent" />
        <Badge className="absolute top-3 left-3 bg-[#F97316]/90 text-white text-[10px] border-0">
          {t(product.category.name, product.category.nameEn)}
        </Badge>
        {product.salesCount > 500 && (
          <Badge className="absolute top-3 right-3 bg-red-500/90 text-white text-[10px] border-0">
            <Flame className="w-3 h-3 mr-1" />
            {t('حار', 'Hot')}
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-sm mb-1 group-hover:text-[#F97316] transition-colors line-clamp-1">
          {t(product.name, product.nameEn)}
        </h3>
        <p className="text-xs text-gray-500 mb-3 line-clamp-1">
          {product.description && t(product.description, product.descriptionEn || '')}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-[#F97316]">${product.price.toFixed(2)}</span>
            <span className="text-xs text-gray-500 mx-1">|</span>
            <span className="text-sm text-gray-400">{product.priceEgp} {t('ج.م', 'EGP')}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Clock className="w-3 h-3" />
            <span>{product.activationTime || t('فوري', 'Instant')}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
