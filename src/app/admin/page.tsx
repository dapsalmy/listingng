import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { Users, Package, Flag, TrendingUp } from 'lucide-react'

export default async function AdminPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user || (session.user as any).role !== 'ADMIN') {
    redirect('/')
  }

  // Fetch statistics
  const [totalUsers, totalAds, pendingAds, activeAds] = await Promise.all([
    prisma.user.count(),
    prisma.ad.count(),
    prisma.ad.count({ where: { status: 'PENDING' } }),
    prisma.ad.count({ where: { status: 'ACTIVE' } }),
  ])

  // Fetch recent ads for approval
  const recentPendingAds = await prisma.ad.findMany({
    where: { status: 'PENDING' },
    include: {
      user: true,
      category: true,
    },
    orderBy: { createdAt: 'desc' },
    take: 10,
  })

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Users</p>
                <p className="text-3xl font-bold">{totalUsers}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Ads</p>
                <p className="text-3xl font-bold">{totalAds}</p>
              </div>
              <div className="bg-primary-100 p-3 rounded-full">
                <Package className="h-6 w-6 text-primary-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Pending Approval</p>
                <p className="text-3xl font-bold">{pendingAds}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-full">
                <Flag className="h-6 w-6 text-yellow-600" />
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
        </div>

        {/* Pending Ads */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Pending Ads for Approval</h2>
          {recentPendingAds.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-sm font-semibold">Title</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">User</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">Category</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">Price</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">Date</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {recentPendingAds.map((ad) => (
                    <tr key={ad.id}>
                      <td className="px-4 py-3">
                        <Link href={`/ads/${ad.slug}`} className="text-primary-600 hover:underline">
                          {ad.title}
                        </Link>
                      </td>
                      <td className="px-4 py-3">{ad.user.name}</td>
                      <td className="px-4 py-3">{ad.category.name}</td>
                      <td className="px-4 py-3">₦{ad.price.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        {new Date(ad.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button className="text-green-600 hover:text-green-700 text-sm">
                            Approve
                          </button>
                          <button className="text-red-600 hover:text-red-700 text-sm">
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-600 text-center py-8">No pending ads</p>
          )}
        </div>
      </div>
    </div>
  )
}
