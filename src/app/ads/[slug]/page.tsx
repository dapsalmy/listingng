import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Phone, MessageCircle, Clock, Eye, Heart, Share2, Flag } from 'lucide-react'
import { formatPrice, formatDate } from '@/lib/utils'
import ImageGallery from '@/components/ads/ImageGallery'
import ContactSeller from '@/components/ads/ContactSeller'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

interface AdPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: AdPageProps) {
  const ad = await prisma.ad.findUnique({
    where: { slug: params.slug },
    include: {
      category: true,
    },
  })

  if (!ad) {
    return {
      title: 'Ad Not Found',
    }
  }

  return {
    title: `${ad.title} - Listing NG`,
    description: ad.description.substring(0, 160),
    openGraph: {
      title: ad.title,
      description: ad.description.substring(0, 160),
      images: ad.images.length > 0 ? [ad.images[0]] : [],
    },
  }
}

export default async function AdPage({ params }: AdPageProps) {
  const session = await getServerSession(authOptions)

  const ad = await prisma.ad.findUnique({
    where: { slug: params.slug },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          image: true,
          createdAt: true,
          _count: {
            select: {
              ads: true,
            },
          },
        },
      },
      category: true,
      subCategory: true,
    },
  })

  if (!ad) {
    notFound()
  }

  // Increment view count
  await prisma.ad.update({
    where: { id: ad.id },
    data: { views: { increment: 1 } },
  })

  // Fetch similar ads
  const similarAds = await prisma.ad.findMany({
    where: {
      categoryId: ad.categoryId,
      id: { not: ad.id },
      status: 'ACTIVE',
    },
    include: {
      user: true,
      category: true,
    },
    take: 4,
    orderBy: {
      createdAt: 'desc',
    },
  })

  const isOwner = session?.user && (session.user as any).id === ad.userId

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm">
          <Link href="/" className="text-primary-600 hover:text-primary-700">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href={`/categories/${ad.category.slug}`} className="text-primary-600 hover:text-primary-700">
            {ad.category.name}
          </Link>
          {ad.subCategory && (
            <>
              <span className="mx-2">/</span>
              <span className="text-gray-600">{ad.subCategory.name}</span>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Images */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <ImageGallery images={ad.images} title={ad.title} />
            </div>

            {/* Title & Price */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{ad.title}</h1>
                  <div className="flex items-center text-sm text-gray-500 gap-4">
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {formatDate(ad.createdAt)}
                    </span>
                    <span className="flex items-center">
                      <Eye className="h-4 w-4 mr-1" />
                      {ad.views} views
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 border rounded-lg hover:bg-gray-50">
                    <Heart className="h-5 w-5" />
                  </button>
                  <button className="p-2 border rounded-lg hover:bg-gray-50">
                    <Share2 className="h-5 w-5" />
                  </button>
                  {!isOwner && (
                    <button className="p-2 border rounded-lg hover:bg-gray-50 text-red-600">
                      <Flag className="h-5 w-5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-bold text-primary-600">
                  {formatPrice(ad.price)}
                </span>
                {ad.negotiable && (
                  <span className="text-sm text-gray-500">(Negotiable)</span>
                )}
              </div>

              {ad.condition && (
                <div className="inline-block px-3 py-1 bg-gray-100 rounded-full text-sm">
                  Condition: {ad.condition.replace(/_/g, ' ')}
                </div>
              )}
            </div>

            {/* Description */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Description</h2>
              <div className="prose max-w-none whitespace-pre-wrap">
                {ad.description}
              </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Location</h2>
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-primary-600 mr-2 mt-1" />
                <div>
                  <p className="font-medium">{ad.city}, {ad.state}</p>
                  {ad.address && <p className="text-sm text-gray-600">{ad.address}</p>}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Seller Info */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-semibold mb-4">Seller Information</h3>
              <div className="flex items-center mb-4">
                <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center mr-3">
                  {ad.user.image ? (
                    <Image
                      src={ad.user.image}
                      alt={ad.user.name || 'Seller'}
                      width={48}
                      height={48}
                      className="rounded-full"
                    />
                  ) : (
                    <span className="text-lg font-semibold">
                      {ad.user.name?.charAt(0) || 'U'}
                    </span>
                  )}
                </div>
                <div>
                  <Link
                    href={`/users/${ad.user.id}`}
                    className="font-medium hover:text-primary-600"
                  >
                    {ad.user.name}
                  </Link>
                  <p className="text-sm text-gray-600">
                    Member since {new Date(ad.user.createdAt).getFullYear()}
                  </p>
                  <p className="text-sm text-gray-600">
                    {ad.user._count.ads} ads posted
                  </p>
                </div>
              </div>

              {!isOwner && <ContactSeller ad={ad} />}

              {isOwner && (
                <div className="space-y-2">
                  <Link
                    href={`/dashboard/ads/${ad.id}/edit`}
                    className="block w-full text-center bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700"
                  >
                    Edit Ad
                  </Link>
                  <button className="w-full border border-red-600 text-red-600 py-2 rounded-lg hover:bg-red-50">
                    Delete Ad
                  </button>
                </div>
              )}
            </div>

            {/* Safety Tips */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h3 className="font-semibold mb-2 flex items-center">
                <Flag className="h-4 w-4 mr-2" />
                Safety Tips
              </h3>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• Meet in a public place</li>
                <li>• Check the item before payment</li>
                <li>• Pay only after collecting the item</li>
                <li>• Beware of unrealistic offers</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Similar Ads */}
        {similarAds.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Similar Ads</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarAds.map((similarAd) => (
                <AdCard key={similarAd.id} ad={similarAd} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
