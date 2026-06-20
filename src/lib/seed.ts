import { db } from '@/lib/db'

export async function seedDatabase() {
  // Check if already seeded
  const existingCategories = await db.category.count()
  if (existingCategories > 0) return

  // Seed categories
  const categories = await Promise.all([
    db.category.create({ data: { name: 'خدمات تيك توك', nameEn: 'TikTok Services', slug: 'tiktok', icon: '🎵', sortOrder: 1 } }),
    db.category.create({ data: { name: 'ببجي', nameEn: 'PUBG', slug: 'pubg', icon: '🎯', sortOrder: 2 } }),
    db.category.create({ data: { name: 'فري فاير', nameEn: 'Free Fire', slug: 'free-fire', icon: '🔥', sortOrder: 3 } }),
    db.category.create({ data: { name: 'فالورانت', nameEn: 'Valorant', slug: 'valorant', icon: '⚔️', sortOrder: 4 } }),
    db.category.create({ data: { name: 'ستيم', nameEn: 'Steam', slug: 'steam', icon: '🎮', sortOrder: 5 } }),
    db.category.create({ data: { name: 'بلايستيشن', nameEn: 'PlayStation', slug: 'playstation', icon: '🎮', sortOrder: 6 } }),
    db.category.create({ data: { name: 'إكس بوكس', nameEn: 'Xbox', slug: 'xbox', icon: '🟢', sortOrder: 7 } }),
  ])

  // Seed products
  const products = [
    { name: 'شحن شدات ببجي 60 UC', nameEn: 'PUBG 60 UC', description: 'شحن 60 شدة يوسي لحسابك في ببجي موبايل', descriptionEn: 'Top up 60 UC to your PUBG Mobile account', price: 0.99, priceEgp: 50, activationTime: '5-15 دقيقة', categoryId: categories[1].id, featured: true, salesCount: 1250 },
    { name: 'شحن شدات ببجي 325 UC', nameEn: 'PUBG 325 UC', description: 'شحن 325 شدة يوسي لحسابك في ببجي موبايل', descriptionEn: 'Top up 325 UC to your PUBG Mobile account', price: 4.99, priceEgp: 250, activationTime: '5-15 دقيقة', categoryId: categories[1].id, featured: true, salesCount: 890 },
    { name: 'شحن شدات ببجي 660 UC', nameEn: 'PUBG 660 UC', description: 'شحن 660 شدة يوسي لحسابك في ببجي موبايل مع بونص', descriptionEn: 'Top up 660 UC to your PUBG Mobile account with bonus', price: 9.99, priceEgp: 500, activationTime: '5-15 دقيقة', categoryId: categories[1].id, featured: true, salesCount: 670 },
    { name: 'شحن شدات ببجي 1800 UC', nameEn: 'PUBG 1800 UC', description: 'شحن 1800 شدة يوسي لحسابك في ببجي موبايل مع بونص كبير', descriptionEn: 'Top up 1800 UC to your PUBG Mobile account with big bonus', price: 24.99, priceEgp: 1250, activationTime: '5-15 دقيقة', categoryId: categories[1].id, salesCount: 450 },
    { name: 'شحن جواهر فري فاير 100', nameEn: 'Free Fire 100 Diamonds', description: 'شحن 100 جوهرة لحسابك في فري فاير', descriptionEn: 'Top up 100 diamonds to your Free Fire account', price: 0.99, priceEgp: 50, activationTime: '5-10 دقائق', categoryId: categories[2].id, featured: true, salesCount: 980 },
    { name: 'شحن جواهر فري فاير 310', nameEn: 'Free Fire 310 Diamonds', description: 'شحن 310 جوهرة لحسابك في فري فاير', descriptionEn: 'Top up 310 diamonds to your Free Fire account', price: 2.99, priceEgp: 150, activationTime: '5-10 دقائق', categoryId: categories[2].id, featured: true, salesCount: 760 },
    { name: 'شحن جواهر فري فاير 520', nameEn: 'Free Fire 520 Diamonds', description: 'شحن 520 جوهرة لحسابك في فري فاير مع بونص', descriptionEn: 'Top up 520 diamonds to your Free Fire account with bonus', price: 4.99, priceEgp: 250, activationTime: '5-10 دقائق', categoryId: categories[2].id, salesCount: 540 },
    { name: 'شحن فلورانت 100 VP', nameEn: 'Valorant 100 VP', description: 'شحن 100 نقطة فالورانت لحسابك', descriptionEn: 'Top up 100 Valorant Points to your account', price: 0.99, priceEgp: 50, activationTime: 'فوري', categoryId: categories[3].id, featured: true, salesCount: 1100 },
    { name: 'شحن فالورانت 500 VP', nameEn: 'Valorant 500 VP', description: 'شحن 500 نقطة فالورانت لحسابك', descriptionEn: 'Top up 500 Valorant Points to your account', price: 4.99, priceEgp: 250, activationTime: 'فوري', categoryId: categories[3].id, featured: true, salesCount: 870 },
    { name: 'شحن فالورانت 1050 VP', nameEn: 'Valorant 1050 VP', description: 'شحن 1050 نقطة فالورانت لحسابك مع بونص', descriptionEn: 'Top up 1050 Valorant Points to your account with bonus', price: 9.99, priceEgp: 500, activationTime: 'فوري', categoryId: categories[3].id, salesCount: 620 },
    { name: 'كود ستيم 20$', nameEn: 'Steam Gift Card $20', description: 'كود هدية ستيم بقيمة 20 دولار', descriptionEn: 'Steam gift card worth $20', price: 20.00, priceEgp: 1000, activationTime: 'فوري', categoryId: categories[4].id, featured: true, salesCount: 430 },
    { name: 'كود ستيم 50$', nameEn: 'Steam Gift Card $50', description: 'كود هدية ستيم بقيمة 50 دولار', descriptionEn: 'Steam gift card worth $50', price: 50.00, priceEgp: 2500, activationTime: 'فوري', categoryId: categories[4].id, salesCount: 320 },
    { name: 'كود بلايستيشن 25$', nameEn: 'PlayStation Gift Card $25', description: 'كود هدية بلايستيشن بقيمة 25 دولار', descriptionEn: 'PlayStation gift card worth $25', price: 25.00, priceEgp: 1250, activationTime: 'فوري', categoryId: categories[5].id, salesCount: 350 },
    { name: 'كود بلايستيشن 50$', nameEn: 'PlayStation Gift Card $50', description: 'كود هدية بلايستيشن بقيمة 50 دولار', descriptionEn: 'PlayStation gift card worth $50', price: 50.00, priceEgp: 2500, activationTime: 'فوري', categoryId: categories[5].id, salesCount: 280 },
    { name: 'كود إكس بوكس 25$', nameEn: 'Xbox Gift Card $25', description: 'كود هدية إكس بوكس بقيمة 25 دولار', descriptionEn: 'Xbox gift card worth $25', price: 25.00, priceEgp: 1250, activationTime: 'فوري', categoryId: categories[6].id, salesCount: 190 },
    { name: 'متابعين تيك توك 1000', nameEn: 'TikTok 1000 Followers', description: '1000 متابع حقيقي لحسابك على تيك توك', descriptionEn: '1000 real followers for your TikTok account', price: 4.99, priceEgp: 250, activationTime: '1-24 ساعة', categoryId: categories[0].id, featured: true, salesCount: 560 },
    { name: 'لايكات تيك توك 5000', nameEn: 'TikTok 5000 Likes', description: '5000 لايك على فيديوهاتك في تيك توك', descriptionEn: '5000 likes on your TikTok videos', price: 3.99, priceEgp: 200, activationTime: '1-12 ساعة', categoryId: categories[0].id, salesCount: 440 },
  ]

  for (const product of products) {
    await db.product.create({ data: product })
  }

  // Seed payment methods
  await Promise.all([
    db.paymentMethod.create({ data: { name: 'فودافون كاش', nameEn: 'Vodafone Cash', type: 'egypt', icon: '📱', sortOrder: 1 } }),
    db.paymentMethod.create({ data: { name: 'إنستا باي', nameEn: 'InstaPay', type: 'egypt', icon: '💳', sortOrder: 2 } }),
    db.paymentMethod.create({ data: { name: 'تحويل بنكي', nameEn: 'Bank Transfer', type: 'egypt', icon: '🏦', sortOrder: 3 } }),
    db.paymentMethod.create({ data: { name: 'باي بال', nameEn: 'PayPal', type: 'international', icon: '🅿️', sortOrder: 4 } }),
    db.paymentMethod.create({ data: { name: 'USDT', nameEn: 'USDT (Tether)', type: 'international', icon: '₮', sortOrder: 5 } }),
  ])

  // Seed coupons
  await db.coupon.create({ data: { code: 'TOK10', discount: 10, maxUses: 100, active: true } })
  await db.coupon.create({ data: { code: 'WELCOME20', discount: 20, maxUses: 50, active: true } })

  // Seed admin user (password: admin123)
  await db.user.create({
    data: {
      email: 'admin@tokgames.com',
      name: 'مدير الموقع',
      password: '$2a$10$dummyhashforadmin123',
      role: 'admin',
      phone: '+201000000000',
    }
  })

  console.log('Database seeded successfully!')
}
