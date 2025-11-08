import Link from 'next/link'
import { Search, MapPin, TrendingUp, Shield, Clock, Star } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import AdCard from '@/components/ads/AdCard'
import CategoryCard from '@/components/categories/CategoryCard'

export default async function HomePage() {
  // Fetch featured ads
  const featuredAds = await prisma.ad.findMany({
    where: {
      status: 'ACTIVE',
      featured: true,
      featuredUntil: {
        gte: new Date(),
      },
    },
    include: {
      user: true,
      category: true,
    },
    take: 8,
    orderBy: {
      createdAt: 'desc',
    },
  })

  // Fetch recent ads
  const recentAds = await prisma.ad.findMany({
    where: {
      status: 'ACTIVE',
    },
    include: {
      user: true,
      category: true,
    },
    take: 12,
    orderBy: {
      createdAt: 'desc',
    },
  })

  // Fetch categories
  const categories = await prisma.category.findMany({
    orderBy: {
      order: 'asc',
    },
    take: 8,
  })

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Buy & Sell Anything in Nigeria
            </h1>
            <p className="text-xl mb-8">
              Discover great deals on cars, properties, electronics, and more
            </p>

            {/* Search Bar */}
            <div className="bg-white rounded-lg p-2 shadow-lg">
              <form action="/ads" method="GET" className="flex flex-col md:flex-row gap-2">
                <div className="flex-1 flex items-center px-4 py-2 border-r">
                  <Search className="h-5 w-5 text-gray-400 mr-2" />
                  <input
                    type="text"
                    name="q"
                    placeholder="What are you looking for?"
                    className="flex-1 outline-none text-gray-900"
                  />
                </div>
                <div className="flex items-center px-4 py-2">
                  <MapPin className="h-5 w-5 text-gray-400 mr-2" />
                  <select
                    name="state"
                    className="outline-none text-gray-900 bg-transparent"
                  >
                    <option value="">All Nigeria</option>
                    <option value="Lagos">Lagos</option>
                    <option value="Abuja">Abuja</option>
                    <option value="Rivers">Rivers</option>
                    <option value="Kano">Kano</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="bg-primary-100 p-4 rounded-full mb-4">
                <Shield className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Safe & Secure</h3>
              <p className="text-gray-600">
                Your security is our priority. Buy and sell with confidence.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-primary-100 p-4 rounded-full mb-4">
                <Clock className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quick & Easy</h3>
              <p className="text-gray-600">
                Post your ad in minutes and reach thousands of buyers.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-primary-100 p-4 rounded-full mb-4">
                <Star className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Trusted Platform</h3>
              <p className="text-gray-600">
                Join thousands of satisfied users across Nigeria.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Browse by Category</h2>
            <Link href="/categories" className="text-primary-600 hover:text-primary-700">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Ads */}
      {featuredAds.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="flex items-center mb-8">
              <TrendingUp className="h-6 w-6 text-primary-600 mr-2" />
              <h2 className="text-3xl font-bold">Featured Ads</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredAds.map((ad) => (
                <AdCard key={ad.id} ad={ad} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent Ads */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Recent Ads</h2>
            <Link href="/ads" className="text-primary-600 hover:text-primary-700">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentAds.map((ad) => (
              <AdCard key={ad.id} ad={ad} />
            ))}
          </div>
        </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to sell something?
          </h2>
          <p className="text-xl mb-8">
            Post your ad for free and reach thousands of potential buyers
          </p>
          <Link
            href="/ads/new"
            className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Post Your Ad Now
          </Link>
        </div>
      </section>
    </div>
  )
}
