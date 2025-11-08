import Link from 'next/link'
import { Package } from 'lucide-react'

interface CategoryCardProps {
  category: {
    id: string
    name: string
    slug: string
    icon?: string | null
  }
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition text-center group"
    >
      <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-200 transition">
        <Package className="h-8 w-8 text-primary-600" />
      </div>
      <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition">
        {category.name}
      </h3>
    </Link>
  )
}
