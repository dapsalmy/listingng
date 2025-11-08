import { prisma } from '@/lib/prisma'
import CategoryCard from '@/components/categories/CategoryCard'

export const metadata = {
  title: 'All Categories - Listing NG',
  description: 'Browse all categories on Listing NG',
}

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    include: {
      _count: {
        select: { ads: true },
      },
      subcategories: true,
    },
    orderBy: {
      order: 'asc',
    },
  })

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">All Categories</h1>
          <p className="text-gray-600">Browse ads by category</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div key={category.id} className="bg-white rounded-lg shadow-md p-6">
              <CategoryCard category={category} />
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-2">
                  {category._count.ads} ads
                </p>
                {category.subcategories.length > 0 && (
                  <div className="mt-4">
                    <p className="font-semibold text-sm mb-2">Subcategories:</p>
                    <ul className="space-y-1">
                      {category.subcategories.map((sub) => (
                        <li key={sub.id}>
                          <a
                            href={`/categories/${category.slug}/${sub.slug}`}
                            className="text-sm text-primary-600 hover:text-primary-700"
                          >
                            {sub.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
