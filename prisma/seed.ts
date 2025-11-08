import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting seed...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@listing.ng' },
    update: {},
    create: {
      email: 'admin@listing.ng',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  console.log('Admin user created:', admin.email)

  // Create categories
  const categories = [
    {
      name: 'Vehicles',
      slug: 'vehicles',
      description: 'Cars, motorcycles, and other vehicles',
      icon: '🚗',
      order: 1,
      subcategories: ['Cars', 'Motorcycles', 'Trucks & Vans', 'Auto Parts'],
    },
    {
      name: 'Property',
      slug: 'property',
      description: 'Houses, apartments, land, and commercial properties',
      icon: '🏠',
      order: 2,
      subcategories: ['Houses for Sale', 'Houses for Rent', 'Land', 'Commercial Property'],
    },
    {
      name: 'Electronics',
      slug: 'electronics',
      description: 'Phones, computers, TVs, and gadgets',
      icon: '📱',
      order: 3,
      subcategories: ['Mobile Phones', 'Computers', 'TVs', 'Audio & Music', 'Cameras'],
    },
    {
      name: 'Home & Garden',
      slug: 'home-garden',
      description: 'Furniture, appliances, and home decor',
      icon: '🛋️',
      order: 4,
      subcategories: ['Furniture', 'Appliances', 'Kitchen', 'Garden', 'Home Decor'],
    },
    {
      name: 'Fashion',
      slug: 'fashion',
      description: 'Clothing, shoes, and accessories',
      icon: '👔',
      order: 5,
      subcategories: ['Men\'s Fashion', 'Women\'s Fashion', 'Shoes', 'Bags', 'Accessories'],
    },
    {
      name: 'Services',
      slug: 'services',
      description: 'Professional and personal services',
      icon: '💼',
      order: 6,
      subcategories: ['Business Services', 'Repair Services', 'Event Services', 'Education'],
    },
    {
      name: 'Jobs',
      slug: 'jobs',
      description: 'Job listings and career opportunities',
      icon: '💼',
      order: 7,
      subcategories: ['Full Time', 'Part Time', 'Contract', 'Internship'],
    },
    {
      name: 'Sports & Hobbies',
      slug: 'sports-hobbies',
      description: 'Sports equipment, musical instruments, and hobby items',
      icon: '⚽',
      order: 8,
      subcategories: ['Sports Equipment', 'Musical Instruments', 'Books', 'Art & Collectibles'],
    },
  ]

  for (const categoryData of categories) {
    const { subcategories, ...catData } = categoryData

    const category = await prisma.category.upsert({
      where: { slug: catData.slug },
      update: catData,
      create: catData,
    })

    console.log(`Category created: ${category.name}`)

    // Create subcategories
    for (const subName of subcategories) {
      const subSlug = `${catData.slug}-${subName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

      await prisma.subCategory.upsert({
        where: { slug: subSlug },
        update: {},
        create: {
          name: subName,
          slug: subSlug,
          categoryId: category.id,
        },
      })
    }

    console.log(`Subcategories created for ${category.name}`)
  }

  console.log('Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('Seed error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
