'use client'

import { useAppStore } from '@/store/app-store'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import {
  BarChart3,
  Package,
  Users,
  CreditCard,
  Settings,
  Gamepad2,
  DollarSign,
  TrendingUp,
  ShoppingBag,
  UserPlus,
  Upload,
  Plus,
  Trash2,
  Edit,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  FileDown,
  Tag,
  Code2,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { toast } from '@/hooks/use-toast'

interface Stats {
  totalOrders: number
  totalProducts: number
  totalUsers: number
  totalRevenue: number
  todayOrders: number
  monthOrders: number
  todayRevenue: number
  monthRevenue: number
  topProducts: any[]
  recentOrders: any[]
}

export function AdminPanel() {
  const { language, isAuthenticated, user, navigate } = useAppStore()
  const t = (ar: string, en: string) => language === 'ar' ? ar : en
  const dir = language === 'ar' ? 'rtl' : 'ltr'

  const [stats, setStats] = useState<Stats | null>(null)
  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [orders, setOrders] = useState<any[]>([])
  const [codes, setCodes] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    fetch('/api/admin/stats').then(r => r.json()).then(setStats)
    fetch('/api/products').then(r => r.json()).then(setProducts)
    fetch('/api/categories').then(r => r.json()).then(setCategories)
    fetch('/api/orders').then(r => r.json()).then(setOrders)
    fetch('/api/admin/codes').then(r => r.json()).then(setCodes)
  }, [])

  // Show product add form
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [newProduct, setNewProduct] = useState({ name: '', nameEn: '', description: '', descriptionEn: '', price: '', priceEgp: '', categoryId: '', activationTime: '' })

  // Show code upload
  const [showUploadCodes, setShowUploadCodes] = useState(false)
  const [newCodes, setNewCodes] = useState('')
  const [codeProductId, setCodeProductId] = useState('')

  const handleAddProduct = async () => {
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newProduct,
          price: parseFloat(newProduct.price),
          priceEgp: parseFloat(newProduct.priceEgp),
        }),
      })
      if (res.ok) {
        toast({ title: t('تم إضافة المنتج بنجاح', 'Product added successfully') })
        setShowAddProduct(false)
        fetch('/api/products').then(r => r.json()).then(setProducts)
      }
    } catch {
      toast({ title: t('حدث خطأ', 'An error occurred'), variant: 'destructive' })
    }
  }

  const handleUploadCodes = async () => {
    try {
      const codesList = newCodes.split('\n').map(c => c.trim()).filter(Boolean)
      const res = await fetch('/api/admin/codes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ codes: codesList, productId: codeProductId }),
      })
      if (res.ok) {
        toast({ title: t('تم رفع الأكواد بنجاح', 'Codes uploaded successfully') })
        setShowUploadCodes(false)
        setNewCodes('')
        fetch('/api/admin/codes').then(r => r.json()).then(setCodes)
      }
    } catch {
      toast({ title: t('حدث خطأ', 'An error occurred'), variant: 'destructive' })
    }
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4" dir={dir}>
        <Settings className="w-16 h-16 text-gray-700" />
        <h2 className="text-xl font-semibold text-gray-400">{t('غير مصرح بالدخول', 'Unauthorized')}</h2>
        <Button onClick={() => navigate('login')} className="bg-[#F97316] hover:bg-[#EA580C] text-white">
          {t('تسجيل الدخول كمدير', 'Sign in as admin')}
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" dir={dir}>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Settings className="w-7 h-7 text-[#F97316]" />
          <div>
            <h1 className="text-3xl font-bold">{t('لوحة التحكم', 'Admin Panel')}</h1>
            <p className="text-gray-500 text-sm">{t('إدارة المتجر والمنتجات والطلبات', 'Manage store, products and orders')}</p>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-[#111] border border-white/5 p-1 flex flex-wrap h-auto gap-1">
          <TabsTrigger value="overview" className="data-[state=active]:bg-[#F97316] data-[state=active]:text-white">
            <BarChart3 className="w-4 h-4 mr-2" />
            {t('نظرة عامة', 'Overview')}
          </TabsTrigger>
          <TabsTrigger value="products" className="data-[state=active]:bg-[#F97316] data-[state=active]:text-white">
            <Package className="w-4 h-4 mr-2" />
            {t('المنتجات', 'Products')}
          </TabsTrigger>
          <TabsTrigger value="codes" className="data-[state=active]:bg-[#F97316] data-[state=active]:text-white">
            <Code2 className="w-4 h-4 mr-2" />
            {t('الأكواد', 'Codes')}
          </TabsTrigger>
          <TabsTrigger value="orders" className="data-[state=active]:bg-[#F97316] data-[state=active]:text-white">
            <ShoppingBag className="w-4 h-4 mr-2" />
            {t('الطلبات', 'Orders')}
          </TabsTrigger>
          <TabsTrigger value="customers" className="data-[state=active]:bg-[#F97316] data-[state=active]:text-white">
            <Users className="w-4 h-4 mr-2" />
            {t('العملاء', 'Customers')}
          </TabsTrigger>
        </TabsList>

        {/* Overview */}
        <TabsContent value="overview" className="space-y-6">
          {stats && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={ShoppingBag} label={t('طلبات اليوم', 'Today Orders')} value={stats.todayOrders.toString()} color="text-[#F97316]" />
                <StatCard icon={DollarSign} label={t('أرباح اليوم', 'Today Revenue')} value={`$${stats.todayRevenue.toFixed(2)}`} color="text-green-400" />
                <StatCard icon={TrendingUp} label={t('طلبات الشهر', 'Month Orders')} value={stats.monthOrders.toString()} color="text-blue-400" />
                <StatCard icon={Users} label={t('عدد العملاء', 'Total Customers')} value={stats.totalUsers.toString()} color="text-purple-400" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top Products */}
                <Card className="bg-[#111] border-white/5">
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-[#F97316]" />
                      {t('الأكثر مبيعاً', 'Best Sellers')}
                    </h3>
                    <div className="space-y-3">
                      {stats.topProducts.map((product: any, i: number) => (
                        <div key={product.id} className="flex items-center gap-3 py-2">
                          <span className="w-6 h-6 rounded-full bg-[#F97316]/10 text-[#F97316] text-xs flex items-center justify-center font-bold">
                            {i + 1}
                          </span>
                          <div className="flex-1 min-w-0">
                            <span className="text-sm truncate block">{t(product.name, product.nameEn)}</span>
                            <span className="text-xs text-gray-500">{product.salesCount} {t('مبيعات', 'sales')}</span>
                          </div>
                          <span className="text-sm font-semibold text-[#F97316]">${product.price}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Orders */}
                <Card className="bg-[#111] border-white/5">
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-[#F97316]" />
                      {t('أحدث الطلبات', 'Recent Orders')}
                    </h3>
                    <div className="space-y-3 max-h-80 overflow-y-auto">
                      {stats.recentOrders.map((order: any) => (
                        <div key={order.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                          <div>
                            <span className="text-sm font-mono text-gray-400">#{order.id.slice(-8)}</span>
                            <span className="block text-xs text-gray-500">{order.user?.name || order.user?.email}</span>
                          </div>
                          <div className="text-left">
                            <span className="text-sm font-semibold">${order.totalUsd.toFixed(2)}</span>
                            <Badge className={`ml-2 text-[10px] border-0 ${
                              order.status === 'delivered' ? 'bg-green-500/10 text-green-400' :
                              order.status === 'paid' ? 'bg-blue-500/10 text-blue-400' :
                              order.status === 'cancelled' ? 'bg-red-500/10 text-red-400' :
                              'bg-yellow-500/10 text-yellow-400'
                            }`}>
                              {order.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </TabsContent>

        {/* Products */}
        <TabsContent value="products" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">{t('إدارة المنتجات', 'Products Management')}</h3>
            <Button
              onClick={() => setShowAddProduct(!showAddProduct)}
              className="bg-[#F97316] hover:bg-[#EA580C] text-white"
            >
              <Plus className="w-4 h-4 mr-1" />
              {t('إضافة منتج', 'Add Product')}
            </Button>
          </div>

          {showAddProduct && (
            <Card className="bg-[#111] border-white/5">
              <CardContent className="p-6 space-y-4">
                <h4 className="font-semibold text-[#F97316]">{t('إضافة منتج جديد', 'Add New Product')}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-400">{t('اسم المنتج (عربي)', 'Product Name (Arabic)')}</Label>
                    <Input value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} className="bg-white/5 border-white/10 text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-400">{t('اسم المنتج (إنجليزي)', 'Product Name (English)')}</Label>
                    <Input value={newProduct.nameEn} onChange={(e) => setNewProduct({...newProduct, nameEn: e.target.value})} className="bg-white/5 border-white/10 text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-400">{t('السعر بالدولار', 'Price (USD)')}</Label>
                    <Input type="number" value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} className="bg-white/5 border-white/10 text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-400">{t('السعر بالجنيه', 'Price (EGP)')}</Label>
                    <Input type="number" value={newProduct.priceEgp} onChange={(e) => setNewProduct({...newProduct, priceEgp: e.target.value})} className="bg-white/5 border-white/10 text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-400">{t('التصنيف', 'Category')}</Label>
                    <Select value={newProduct.categoryId} onValueChange={(v) => setNewProduct({...newProduct, categoryId: v})}>
                      <SelectTrigger className="bg-white/5 border-white/10 text-white">
                        <SelectValue placeholder={t('اختر التصنيف', 'Select category')} />
                      </SelectTrigger>
                      <SelectContent className="bg-[#111] border-white/10">
                        {categories.map((cat: any) => (
                          <SelectItem key={cat.id} value={cat.id}>{cat.icon} {t(cat.name, cat.nameEn)}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-400">{t('مدة التفعيل', 'Activation Time')}</Label>
                    <Input value={newProduct.activationTime} onChange={(e) => setNewProduct({...newProduct, activationTime: e.target.value})} className="bg-white/5 border-white/10 text-white" placeholder={t('مثال: 5-15 دقيقة', 'e.g. 5-15 minutes')} />
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <Label className="text-sm text-gray-400">{t('الوصف (عربي)', 'Description (Arabic)')}</Label>
                    <Input value={newProduct.description} onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} className="bg-white/5 border-white/10 text-white" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleAddProduct} className="bg-[#F97316] hover:bg-[#EA580C] text-white">
                    {t('إضافة', 'Add')}
                  </Button>
                  <Button variant="outline" onClick={() => setShowAddProduct(false)} className="border-white/10 text-gray-400">
                    {t('إلغاء', 'Cancel')}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Products List */}
          <Card className="bg-[#111] border-white/5">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('المنتج', 'Product')}</th>
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('التصنيف', 'Category')}</th>
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('السعر', 'Price')}</th>
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('المبيعات', 'Sales')}</th>
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('الحالة', 'Status')}</th>
                      <th className="px-4 py-3 text-xs text-gray-500 font-medium">{t('إجراءات', 'Actions')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product: any) => (
                      <tr key={product.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-[#1A1A2E] flex items-center justify-center">
                              <Gamepad2 className="w-4 h-4 text-[#F97316]/30" />
                            </div>
                            <span className="text-sm">{t(product.name, product.nameEn)}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-400">{product.category?.icon} {product.category && t(product.category.name, product.category.nameEn)}</td>
                        <td className="px-4 py-3 text-sm font-semibold text-[#F97316]">${product.price}</td>
                        <td className="px-4 py-3 text-sm text-gray-400">{product.salesCount}</td>
                        <td className="px-4 py-3">
                          <Badge className={product.active ? 'bg-green-500/10 text-green-400 border-0' : 'bg-red-500/10 text-red-400 border-0'}>
                            {product.active ? t('نشط', 'Active') : t('معطل', 'Inactive')}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-500 hover:text-white">
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-red-500 hover:text-red-400">
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Codes */}
        <TabsContent value="codes" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">{t('إدارة الأكواد', 'Codes Management')}</h3>
            <Button
              onClick={() => setShowUploadCodes(!showUploadCodes)}
              className="bg-[#F97316] hover:bg-[#EA580C] text-white"
            >
              <Upload className="w-4 h-4 mr-1" />
              {t('رفع أكواد', 'Upload Codes')}
            </Button>
          </div>

          {showUploadCodes && (
            <Card className="bg-[#111] border-white/5">
              <CardContent className="p-6 space-y-4">
                <h4 className="font-semibold text-[#F97316]">{t('رفع أكواد دفعة واحدة', 'Batch Upload Codes')}</h4>
                <div className="space-y-2">
                  <Label className="text-sm text-gray-400">{t('المنتج', 'Product')}</Label>
                  <Select value={codeProductId} onValueChange={setCodeProductId}>
                    <SelectTrigger className="bg-white/5 border-white/10 text-white">
                      <SelectValue placeholder={t('اختر المنتج', 'Select product')} />
                    </SelectTrigger>
                    <SelectContent className="bg-[#111] border-white/10">
                      {products.map((product: any) => (
                        <SelectItem key={product.id} value={product.id}>{t(product.name, product.nameEn)}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm text-gray-400">{t('الأكواد (كود في كل سطر)', 'Codes (one per line)')}</Label>
                  <textarea
                    value={newCodes}
                    onChange={(e) => setNewCodes(e.target.value)}
                    placeholder="XXXX-XXXX-XXXX&#10;YYYY-YYYY-YYYY&#10;ZZZZ-ZZZZ-ZZZZ"
                    className="w-full h-40 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-gray-600 text-sm font-mono"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleUploadCodes} className="bg-[#F97316] hover:bg-[#EA580C] text-white">
                    <Upload className="w-4 h-4 mr-1" />
                    {t('رفع', 'Upload')}
                  </Button>
                  <Button variant="outline" onClick={() => setShowUploadCodes(false)} className="border-white/10 text-gray-400">
                    {t('إلغاء', 'Cancel')}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Codes Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card className="bg-[#111] border-white/5">
              <CardContent className="p-4 text-center">
                <span className="text-2xl font-bold text-[#F97316]">{codes.length}</span>
                <span className="block text-xs text-gray-500">{t('إجمالي الأكواد', 'Total Codes')}</span>
              </CardContent>
            </Card>
            <Card className="bg-[#111] border-white/5">
              <CardContent className="p-4 text-center">
                <span className="text-2xl font-bold text-green-400">{codes.filter((c: any) => !c.sold).length}</span>
                <span className="block text-xs text-gray-500">{t('أكواد متاحة', 'Available')}</span>
              </CardContent>
            </Card>
            <Card className="bg-[#111] border-white/5">
              <CardContent className="p-4 text-center">
                <span className="text-2xl font-bold text-red-400">{codes.filter((c: any) => c.sold).length}</span>
                <span className="block text-xs text-gray-500">{t('أكواد مباعة', 'Sold')}</span>
              </CardContent>
            </Card>
          </div>

          {/* Codes List */}
          <Card className="bg-[#111] border-white/5">
            <CardContent className="p-0">
              <div className="overflow-x-auto max-h-96 overflow-y-auto">
                <table className="w-full">
                  <thead className="sticky top-0 bg-[#111]">
                    <tr className="border-b border-white/5">
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('الكود', 'Code')}</th>
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('المنتج', 'Product')}</th>
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('الحالة', 'Status')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {codes.slice(0, 50).map((code: any) => (
                      <tr key={code.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                        <td className="px-4 py-3 text-sm font-mono text-gray-300">{code.code}</td>
                        <td className="px-4 py-3 text-sm text-gray-400">{code.product && t(code.product.name, code.product.nameEn)}</td>
                        <td className="px-4 py-3">
                          <Badge className={code.sold ? 'bg-red-500/10 text-red-400 border-0' : 'bg-green-500/10 text-green-400 border-0'}>
                            {code.sold ? t('مباع', 'Sold') : t('متاح', 'Available')}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Orders */}
        <TabsContent value="orders" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">{t('إدارة الطلبات', 'Orders Management')}</h3>
            <Button variant="outline" className="border-[#F97316]/30 text-[#F97316] hover:bg-[#F97316]/10">
              <FileDown className="w-4 h-4 mr-1" />
              {t('تصدير Excel', 'Export Excel')}
            </Button>
          </div>

          <Card className="bg-[#111] border-white/5">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('رقم الطلب', 'Order #')}</th>
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('العميل', 'Customer')}</th>
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('المبلغ', 'Amount')}</th>
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('طريقة الدفع', 'Payment')}</th>
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('الحالة', 'Status')}</th>
                      <th className="px-4 py-3 text-xs text-gray-500 font-medium">{t('إجراءات', 'Actions')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order: any) => (
                      <tr key={order.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                        <td className="px-4 py-3 text-sm font-mono text-gray-400">#{order.id.slice(-8)}</td>
                        <td className="px-4 py-3 text-sm text-gray-300">{order.user?.name || order.user?.email}</td>
                        <td className="px-4 py-3 text-sm font-semibold text-[#F97316]">${order.totalUsd.toFixed(2)}</td>
                        <td className="px-4 py-3 text-sm text-gray-400">{order.paymentMethod || '-'}</td>
                        <td className="px-4 py-3">
                          <Badge className={`border-0 ${
                            order.status === 'delivered' ? 'bg-green-500/10 text-green-400' :
                            order.status === 'paid' ? 'bg-blue-500/10 text-blue-400' :
                            order.status === 'cancelled' ? 'bg-red-500/10 text-red-400' :
                            'bg-yellow-500/10 text-yellow-400'
                          }`}>
                            {order.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-green-500 hover:text-green-400" title={t('قبول', 'Accept')}>
                              <CheckCircle2 className="w-3 h-3" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-red-500 hover:text-red-400" title={t('رفض', 'Reject')}>
                              <XCircle className="w-3 h-3" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-500 hover:text-white" title={t('تفاصيل', 'Details')}>
                              <Eye className="w-3 h-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Customers */}
        <TabsContent value="customers" className="space-y-6">
          <h3 className="font-semibold">{t('إدارة العملاء', 'Customers Management')}</h3>

          <Card className="bg-[#111] border-white/5">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('العميل', 'Customer')}</th>
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('البريد', 'Email')}</th>
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('الدور', 'Role')}</th>
                      <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">{t('تاريخ التسجيل', 'Joined')}</th>
                      <th className="px-4 py-3 text-xs text-gray-500 font-medium">{t('إجراءات', 'Actions')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-white/5">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#F97316] flex items-center justify-center text-white text-xs font-bold">م</div>
                          <span className="text-sm">{t('مدير الموقع', 'Admin')}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-400">admin@tokgames.com</td>
                      <td className="px-4 py-3">
                        <Badge className="bg-[#F97316]/10 text-[#F97316] border-0">{t('مدير', 'Admin')}</Badge>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-500">-</td>
                      <td className="px-4 py-3">-</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, color }: { icon: any; label: string; value: string; color: string }) {
  return (
    <Card className="bg-[#111] border-white/5 card-hover">
      <CardContent className="p-5 flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center`}>
          <Icon className={`w-6 h-6 ${color}`} />
        </div>
        <div>
          <span className="text-2xl font-bold">{value}</span>
          <span className="block text-xs text-gray-500">{label}</span>
        </div>
      </CardContent>
    </Card>
  )
}
