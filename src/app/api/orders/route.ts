import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    const where: any = {}
    if (userId) where.userId = userId

    const orders = await db.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        items: { include: { product: true } },
        user: { select: { id: true, name: true, email: true } },
      },
    })

    return NextResponse.json(orders)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Check coupon
    let discount = 0
    if (body.couponCode) {
      const coupon = await db.coupon.findFirst({
        where: {
          code: body.couponCode,
          active: true,
          usedCount: { lt: db.coupon.fields.maxUses ? 999999 : 999999 },
        }
      })
      if (coupon) {
        discount = coupon.discount
        await db.coupon.update({ where: { id: coupon.id }, data: { usedCount: { increment: 1 } } })
      }
    }

    const order = await db.order.create({
      data: {
        userId: body.userId,
        status: 'pending',
        paymentMethod: body.paymentMethod,
        totalUsd: body.totalUsd * (1 - discount / 100),
        totalEgp: body.totalEgp * (1 - discount / 100),
        couponCode: body.couponCode,
        discount,
        items: {
          create: body.items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
            priceEgp: item.priceEgp,
          }))
        }
      },
      include: { items: true }
    })

    return NextResponse.json(order)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}
