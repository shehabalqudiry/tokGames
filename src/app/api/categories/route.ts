import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const categories = await db.category.findMany({
      where: { active: true },
      orderBy: { sortOrder: 'asc' },
      include: {
        _count: { select: { products: { where: { active: true } } } }
      }
    })
    return NextResponse.json(categories)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const category = await db.category.create({
      data: {
        name: body.name,
        nameEn: body.nameEn,
        slug: body.slug,
        icon: body.icon,
        sortOrder: body.sortOrder || 0,
      }
    })
    return NextResponse.json(category)
  } catch {
    return NextResponse.json({ error: 'Failed to create category' }, { status: 500 })
  }
}
