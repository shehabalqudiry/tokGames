import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const featured = searchParams.get('featured')
    const search = searchParams.get('search')
    const id = searchParams.get('id')
    const sort = searchParams.get('sort')

    const where: any = { active: true }

    if (id) {
      where.id = id
    }

    if (category) {
      const cat = await db.category.findFirst({ where: { slug: category } })
      if (cat) where.categoryId = cat.id
    }

    if (featured === 'true') where.featured = true

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { nameEn: { contains: search } },
        { description: { contains: search } },
      ]
    }

    let orderBy: any = { sortOrder: 'asc' }
    if (sort === 'price_asc') orderBy = { price: 'asc' }
    if (sort === 'price_desc') orderBy = { price: 'desc' }
    if (sort === 'popular') orderBy = { salesCount: 'desc' }
    if (sort === 'newest') orderBy = { createdAt: 'desc' }

    const products = await db.product.findMany({
      where,
      orderBy,
      include: { category: true },
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const product = await db.product.create({
      data: {
        name: body.name,
        nameEn: body.nameEn,
        description: body.description,
        descriptionEn: body.descriptionEn,
        price: body.price,
        priceEgp: body.priceEgp,
        image: body.image,
        categoryId: body.categoryId,
        activationTime: body.activationTime,
        featured: body.featured || false,
        sortOrder: body.sortOrder || 0,
      }
    })
    return NextResponse.json(product)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 })
  }
}
