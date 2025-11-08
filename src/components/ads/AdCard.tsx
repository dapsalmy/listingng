import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Clock } from 'lucide-react'
import { formatPrice, formatDate } from '@/lib/utils'

interface AdCardProps {
  ad: {
    id: string
    title: string
    slug: string
    price: number
    images: string[]
    city: string
    state: string
    createdAt: Date
    featured: boolean
    category: {
      name: string
    }
  }
}

export default function AdCard({ ad }: AdCardProps) {
  const imageUrl = ad.images[0] || '/placeholder-ad.jpg'

  return (
    <Link href={`/ads/${ad.slug}`} className="group">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
        {/* Image */}
        <div className="relative h-48 bg-gray-200">
          <Image
            src={imageUrl}
            alt={ad.title}
            fill
            className="object-cover group-hover:scale-105 transition"
          />
          {ad.featured && (
            <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded text-xs font-semibold">
              Featured
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="text-xs text-gray-500 mb-1">{ad.category.name}</p>
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary-600 transition">
            {ad.title}
          </h3>
          <p className="text-2xl font-bold text-primary-600 mb-3">
            {formatPrice(ad.price)}
          </p>
          <div className="flex items-center text-sm text-gray-500 mb-2">
            <MapPin className="h-4 w-4 mr-1" />
            <span>{ad.city}, {ad.state}</span>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <Clock className="h-4 w-4 mr-1" />
            <span>{formatDate(ad.createdAt)}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
