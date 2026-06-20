'use client'

import { useAppStore } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Gamepad2,
  Search,
  SlidersHorizontal,
  Clock,
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  LayoutList,
} from 'lucide-react'
import { useEffect, useState } from 'react'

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

interface Category {
  id: string
  name: string
  nameEn: string
  slug: string
  icon?: string
  _count?: { products: number }
}

export function StorePage() {
  const { language, selectedCategory, setCategory, navigate } = useAppStore()
  const t = (ar: string, en: string) => language === 'ar' ? ar : en
  const dir = language === 'ar' ? 'rtl' : 'ltr'

  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('popular')
  const [gridView, setGridView] = useState(true)

  useEffect(() => {
    fetch('/api/categories').then(r => r.json()).then(setCategories)
  }, [])

  useEffect(() => {
    const params = new URLSearchParams()
    if (selectedCategory) params.set('category', selectedCategory)
    if (search) params.set('search', search)
    if (sort) params.set('sort', sort)
    fetch(`/api/products?${params.toString()}`).then(r => r.json()).then(setProducts)
  }, [selectedCategory, search, sort])

  return (
    <div dir={dir}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">{t('المتجر', 'Store')}</h1>
            <p className="text-gray-500 mt-1">
              {t(
                `تصفح ${products.length} منتج`,
                `Browse ${products.length} products`
              )}
            </p>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-72">
              <Search className="absolute top-1/2 -translate-y-1/2 right-3 w-4 h-4 text-gray-500" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('ابحث عن منتج...', 'Search products...')}
                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 pr-10"
              />
            </div>
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="w-40 bg-white/5 border-white/10 text-white">
                <SlidersHorizontal className="w-4 h-4 text-gray-500 ml-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#111] border-white/10">
                <SelectItem value="popular">{t('الأكثر مبيعاً', 'Best Selling')}</SelectItem>
                <SelectItem value="newest">{t('الأحدث', 'Newest')}</SelectItem>
                <SelectItem value="price_asc">{t('السعر: الأقل أولاً', 'Price: Low to High')}</SelectItem>
                <SelectItem value="price_desc">{t('السعر: الأعلى أولاً', 'Price: High to Low')}</SelectItem>
              </SelectContent>
            </Select>
            <div className="hidden md:flex border border-white/10 rounded-lg overflow-hidden">
              <Button
                variant="ghost"
                size="icon"
                className={`rounded-none ${gridView ? 'bg-white/10' : ''}`}
                onClick={() => setGridView(true)}
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className={`rounded-none ${!gridView ? 'bg-white/10' : ''}`}
                onClick={() => setGridView(false)}
              >
                <LayoutList className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar - Categories */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-24 space-y-2">
              <h3 className="font-semibold text-sm text-gray-400 uppercase tracking-wider mb-4">
                {t('التصنيفات', 'Categories')}
              </h3>
              <button
                onClick={() => setCategory(null)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-colors ${
                  !selectedCategory ? 'bg-[#F97316]/10 text-[#F97316] font-medium' : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {t('جميع الألعاب', 'All Games')}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.slug)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors ${
                    selectedCategory === cat.slug ? 'bg-[#F97316]/10 text-[#F97316] font-medium' : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{t(cat.name, cat.nameEn)}</span>
                  {cat._count && (
                    <span className="mr-auto text-xs text-gray-600">{cat._count.products}</span>
                  )}
                </button>
              ))}
            </div>
          </aside>

          {/* Mobile Categories */}
          <div className="lg:hidden w-full">
            <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
              <button
                onClick={() => setCategory(null)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm transition-colors ${
                  !selectedCategory ? 'bg-[#F97316] text-white' : 'bg-white/5 text-gray-400 hover:text-white'
                }`}
              >
                {t('الكل', 'All')}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.slug)}
                  className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-colors ${
                    selectedCategory === cat.slug ? 'bg-[#F97316] text-white' : 'bg-white/5 text-gray-400 hover:text-white'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{t(cat.name, cat.nameEn)}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1 min-w-0">
            {products.length === 0 ? (
              <div className="text-center py-20">
                <Gamepad2 className="w-16 h-16 text-gray-700 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-400">{t('لا توجد منتجات', 'No products found')}</h3>
                <p className="text-sm text-gray-600 mt-1">{t('جرب البحث بكلمات أخرى', 'Try searching with different keywords')}</p>
              </div>
            ) : (
              <div className={gridView ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4' : 'space-y-3'}>
                {products.map((product) => (
                  gridView ? (
                    <Card
                      key={product.id}
                      className="bg-[#111] border-white/5 card-hover cursor-pointer group overflow-hidden"
                      onClick={() => navigate('product', product.id)}
                    >
                      <div className="relative h-36 bg-gradient-to-br from-[#1A1A2E] to-[#0F1B2D] flex items-center justify-center overflow-hidden">
                        <Gamepad2 className="w-10 h-10 text-[#F97316]/30" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent" />
                        <Badge className="absolute top-3 left-3 bg-[#F97316]/90 text-white text-[10px] border-0">
                          {t(product.category.name, product.category.nameEn)}
                        </Badge>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-sm mb-2 group-hover:text-[#F97316] transition-colors line-clamp-1">
                          {t(product.name, product.nameEn)}
                        </h3>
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
                  ) : (
                    <Card
                      key={product.id}
                      className="bg-[#111] border-white/5 card-hover cursor-pointer group"
                      onClick={() => navigate('product', product.id)}
                    >
                      <CardContent className="p-4 flex items-center gap-4">
                        <div className="w-16 h-16 shrink-0 bg-gradient-to-br from-[#1A1A2E] to-[#0F1B2D] rounded-lg flex items-center justify-center">
                          <Gamepad2 className="w-6 h-6 text-[#F97316]/30" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-sm group-hover:text-[#F97316] transition-colors line-clamp-1">
                            {t(product.name, product.nameEn)}
                          </h3>
                          <p className="text-xs text-gray-500 mt-0.5">{t(product.category.name, product.category.nameEn)}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-lg font-bold text-[#F97316]">${product.price.toFixed(2)}</span>
                          <span className="block text-xs text-gray-400">{product.priceEgp} {t('ج.م', 'EGP')}</span>
                        </div>
                      </CardContent>
                    </Card>
                  )
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
