import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import AdCard from '@/components/ads/AdCard'
import Link from 'next/link'

interface CategoryPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const category = await prisma.category.findUnique({
    where: { slug: params.slug },
  })

  if (!category) {
    return {
      title: 'Category Not Found',
    }
  }

  return {
    title: `${category.name} - Listing NG`,
    description: category.description || `Browse ${category.name} ads on Listing NG`,
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const category = await prisma.category.findUnique({
    where: { slug: params.slug },
    include: {
      subcategories: true,
    },
  })

  if (!category) {
    notFound()
  }

  const ads = await prisma.ad.findMany({
    where: {
      categoryId: category.id,
      status: 'ACTIVE',
    },
    include: {
      user: true,
      category: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
    take: 50,
  })

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm">
          <Link href="/" className="text-primary-600 hover:text-primary-700">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/categories" className="text-primary-600 hover:text-primary-700">
            Categories
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-600">{category.name}</span>
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{category.name}</h1>
          {category.description && (
            <p className="text-gray-600">{category.description}</p>
          )}
          <p className="text-sm text-gray-500 mt-2">{ads.length} ads found</p>
        </div>

        {/* Subcategories */}
        {category.subcategories.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Subcategories</h2>
            <div className="flex flex-wrap gap-2">
              {category.subcategories.map((sub) => (
                <Link
                  key={sub.id}
                  href={`/categories/${category.slug}/${sub.slug}`}
                  className="px-4 py-2 bg-white rounded-lg border border-gray-200 hover:border-primary-600 hover:text-primary-600 transition"
                >
                  {sub.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Ads Grid */}
        {ads.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ads.map((ad) => (
              <AdCard key={ad.id} ad={ad} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No ads found in this category</p>
            <Link
              href="/ads/new"
              className="inline-block mt-4 bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700"
            >
              Post the first ad
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
