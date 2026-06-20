import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const codes = await db.gameCode.findMany({
      include: { product: true },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(codes)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to fetch codes' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    // Batch upload codes
    const codes = body.codes as string[]
    const productId = body.productId

    const created = await Promise.all(
      codes.map(code =>
        db.gameCode.create({
          data: { code, productId, sold: false }
        })
      )
    )

    return NextResponse.json({ count: created.length })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to upload codes' }, { status: 500 })
  }
}
