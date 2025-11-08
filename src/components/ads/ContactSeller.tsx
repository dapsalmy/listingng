'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Phone, MessageCircle, Mail } from 'lucide-react'

interface ContactSellerProps {
  ad: {
    id: string
    title: string
    phone?: string | null
    whatsapp?: string | null
    userId: string
    user: {
      name: string | null
      email: string
    }
  }
}

export default function ContactSeller({ ad }: ContactSellerProps) {
  const { data: session } = useSession()
  const router = useRouter()
  const [showPhone, setShowPhone] = useState(false)
  const [showWhatsApp, setShowWhatsApp] = useState(false)

  const handleMessage = () => {
    if (!session) {
      router.push('/auth/signin')
      return
    }
    router.push(`/dashboard/messages?ad=${ad.id}`)
  }

  return (
    <div className="space-y-3">
      {ad.phone && (
        <div>
          {!showPhone ? (
            <button
              onClick={() => setShowPhone(true)}
              className="w-full flex items-center justify-center gap-2 bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700"
            >
              <Phone className="h-4 w-4" />
              Show Phone Number
            </button>
          ) : (
            <a
              href={`tel:${ad.phone}`}
              className="block w-full text-center bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700"
            >
              <Phone className="inline h-4 w-4 mr-2" />
              {ad.phone}
            </a>
          )}
        </div>
      )}

      {ad.whatsapp && (
        <div>
          {!showWhatsApp ? (
            <button
              onClick={() => setShowWhatsApp(true)}
              className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </button>
          ) : (
            <a
              href={`https://wa.me/${ad.whatsapp.replace(/[^0-9]/g, '')}?text=Hi, I'm interested in your ad: ${ad.title}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
            >
              <MessageCircle className="inline h-4 w-4 mr-2" />
              {ad.whatsapp}
            </a>
          )}
        </div>
      )}

      <button
        onClick={handleMessage}
        className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-50"
      >
        <Mail className="h-4 w-4" />
        Send Message
      </button>
    </div>
  )
}
