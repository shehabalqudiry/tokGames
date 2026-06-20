import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const coupons = await db.coupon.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(coupons)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to fetch coupons' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const coupon = await db.coupon.create({
      data: {
        code: body.code,
        discount: body.discount,
        maxUses: body.maxUses,
        active: body.active ?? true,
        expiresAt: body.expiresAt ? new Date(body.expiresAt) : null,
      }
    })
    return NextResponse.json(coupon)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to create coupon' }, { status: 500 })
  }
}
