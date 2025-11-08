import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { Package, Heart, MessageSquare, TrendingUp, Eye } from 'lucide-react'
import AdCard from '@/components/ads/AdCard'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    redirect('/auth/signin')
  }

  const userId = (session.user as any).id

  // Fetch user's ads
  const myAds = await prisma.ad.findMany({
    where: { userId },
    include: {
      category: true,
      user: true,
    },
    orderBy: { createdAt: 'desc' },
    take: 6,
  })

  // Fetch favorites
  const favorites = await prisma.favorite.findMany({
    where: { userId },
    include: {
      ad: {
        include: {
          category: true,
          user: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
    take: 6,
  })

  // Fetch statistics
  const stats = await prisma.ad.aggregate({
    where: { userId },
    _count: true,
    _sum: {
      views: true,
    },
  })

  const activeAds = await prisma.ad.count({
    where: { userId, status: 'ACTIVE' },
  })

  const pendingAds = await prisma.ad.count({
    where: { userId, status: 'PENDING' },
  })

  const unreadMessages = await prisma.message.count({
    where: {
      ad: { userId },
      read: false,
    },
  })

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {session.user.name}!</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Ads</p>
                <p className="text-3xl font-bold">{stats._count}</p>
              </div>
              <div className="bg-primary-100 p-3 rounded-full">
                <Package className="h-6 w-6 text-primary-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Active Ads</p>
                <p className="text-3xl font-bold">{activeAds}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Views</p>
                <p className="text-3xl font-bold">{stats._sum.views || 0}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <Eye className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Messages</p>
                <p className="text-3xl font-bold">{unreadMessages}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <MessageSquare className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link
            href="/ads/new"
            className="bg-primary-600 text-white rounded-lg p-6 hover:bg-primary-700 transition"
          >
            <Package className="h-8 w-8 mb-2" />
            <h3 className="font-semibold text-lg">Post New Ad</h3>
            <p className="text-sm opacity-90">Create a new listing</p>
          </Link>

          <Link
            href="/dashboard/messages"
            className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition"
          >
            <MessageSquare className="h-8 w-8 mb-2 text-purple-600" />
            <h3 className="font-semibold text-lg">Messages</h3>
            <p className="text-sm text-gray-600">{unreadMessages} unread</p>
          </Link>

          <Link
            href="/dashboard/favorites"
            className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition"
          >
            <Heart className="h-8 w-8 mb-2 text-red-600" />
            <h3 className="font-semibold text-lg">Favorites</h3>
            <p className="text-sm text-gray-600">{favorites.length} saved ads</p>
          </Link>
        </div>

        {/* My Ads */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">My Ads</h2>
            <Link href="/dashboard/ads" className="text-primary-600 hover:text-primary-700">
              View all →
            </Link>
          </div>
          {myAds.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myAds.map((ad) => (
                <div key={ad.id} className="relative">
                  <AdCard ad={ad} />
                  <div className="absolute top-2 left-2">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        ad.status === 'ACTIVE'
                          ? 'bg-green-500 text-white'
                          : ad.status === 'PENDING'
                          ? 'bg-yellow-500 text-white'
                          : 'bg-gray-500 text-white'
                      }`}
                    >
                      {ad.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">You haven't posted any ads yet</p>
              <Link
                href="/ads/new"
                className="inline-block bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700"
              >
                Post Your First Ad
              </Link>
            </div>
          )}
        </div>

        {/* Favorites */}
        {favorites.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Favorite Ads</h2>
              <Link href="/dashboard/favorites" className="text-primary-600 hover:text-primary-700">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites.map((favorite) => (
                <AdCard key={favorite.id} ad={favorite.ad} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
