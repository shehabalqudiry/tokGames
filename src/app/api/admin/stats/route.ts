import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const [totalOrders, totalProducts, totalUsers, totalRevenue] = await Promise.all([
      db.order.count(),
      db.product.count({ where: { active: true } }),
      db.user.count(),
      db.order.aggregate({ _sum: { totalUsd: true }, where: { status: 'paid' } }),
    ])

    const todayStart = new Date()
    todayStart.setHours(0, 0, 0, 0)

    const monthStart = new Date()
    monthStart.setDate(1)
    monthStart.setHours(0, 0, 0, 0)

    const [todayOrders, monthOrders, todayRevenue, monthRevenue] = await Promise.all([
      db.order.count({ where: { createdAt: { gte: todayStart } } }),
      db.order.count({ where: { createdAt: { gte: monthStart } } }),
      db.order.aggregate({ _sum: { totalUsd: true }, where: { status: 'paid', createdAt: { gte: todayStart } } }),
      db.order.aggregate({ _sum: { totalUsd: true }, where: { status: 'paid', createdAt: { gte: monthStart } } }),
    ])

    const topProducts = await db.product.findMany({
      orderBy: { salesCount: 'desc' },
      take: 5,
      include: { category: true },
    })

    const recentOrders = await db.order.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
      include: {
        user: { select: { name: true, email: true } },
        items: { include: { product: true } },
      },
    })

    return NextResponse.json({
      totalOrders,
      totalProducts,
      totalUsers,
      totalRevenue: totalRevenue._sum.totalUsd || 0,
      todayOrders,
      monthOrders,
      todayRevenue: todayRevenue._sum.totalUsd || 0,
      monthRevenue: monthRevenue._sum.totalUsd || 0,
      topProducts,
      recentOrders,
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 })
  }
}
