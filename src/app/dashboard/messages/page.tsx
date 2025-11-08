'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import { formatDate } from '@/lib/utils'
import { Send, Loader2 } from 'lucide-react'

export default function MessagesPage() {
  const { data: session, status } = useSession()
  const [messages, setMessages] = useState<any[]>([])
  const [selectedAd, setSelectedAd] = useState<string | null>(null)
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') {
      redirect('/auth/signin')
    }
  }, [status])

  useEffect(() => {
    if (session) {
      fetchMessages()
    }
  }, [session])

  const fetchMessages = async () => {
    try {
      const response = await fetch('/api/messages')
      const data = await response.json()
      setMessages(data.messages || [])
    } catch (error) {
      console.error('Failed to fetch messages:', error)
    } finally {
      setLoading(false)
    }
  }

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedAd || !newMessage.trim()) return

    setSending(true)
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          adId: selectedAd,
          content: newMessage,
        }),
      })

      if (response.ok) {
        setNewMessage('')
        fetchMessages()
      }
    } catch (error) {
      console.error('Failed to send message:', error)
    } finally {
      setSending(false)
    }
  }

  // Group messages by ad
  const messagesByAd = messages.reduce((acc, message) => {
    const adId = message.ad.id
    if (!acc[adId]) {
      acc[adId] = {
        ad: message.ad,
        messages: [],
      }
    }
    acc[adId].messages.push(message)
    return acc
  }, {} as Record<string, any>)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Messages</h1>

        {Object.keys(messagesByAd).length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600 text-lg">No messages yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Conversation List */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 border-b">
                <h2 className="font-semibold">Conversations</h2>
              </div>
              <div className="divide-y">
                {Object.values(messagesByAd).map(({ ad, messages }: any) => (
                  <button
                    key={ad.id}
                    onClick={() => setSelectedAd(ad.id)}
                    className={`w-full p-4 text-left hover:bg-gray-50 ${
                      selectedAd === ad.id ? 'bg-primary-50' : ''
                    }`}
                  >
                    <div className="flex gap-3">
                      <img
                        src={ad.images[0] || '/placeholder-ad.jpg'}
                        alt={ad.title}
                        className="h-12 w-12 object-cover rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{ad.title}</p>
                        <p className="text-sm text-gray-600 truncate">
                          {messages[0].content}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatDate(messages[0].createdAt)}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow-md flex flex-col">
              {selectedAd ? (
                <>
                  <div className="p-4 border-b">
                    <h2 className="font-semibold">
                      {messagesByAd[selectedAd].ad.title}
                    </h2>
                  </div>
                  <div className="flex-1 p-4 space-y-4 overflow-y-auto max-h-96">
                    {messagesByAd[selectedAd].messages
                      .slice()
                      .reverse()
                      .map((message: any) => (
                        <div
                          key={message.id}
                          className={`flex ${
                            message.sender.id === (session?.user as any)?.id
                              ? 'justify-end'
                              : 'justify-start'
                          }`}
                        >
                          <div
                            className={`max-w-xs px-4 py-2 rounded-lg ${
                              message.sender.id === (session?.user as any)?.id
                                ? 'bg-primary-600 text-white'
                                : 'bg-gray-100'
                            }`}
                          >
                            <p>{message.content}</p>
                            <p className="text-xs mt-1 opacity-75">
                              {formatDate(message.createdAt)}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                  <form onSubmit={sendMessage} className="p-4 border-t">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                      <button
                        type="submit"
                        disabled={sending || !newMessage.trim()}
                        className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 disabled:opacity-50"
                      >
                        <Send className="h-5 w-5" />
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-gray-500">
                  Select a conversation to view messages
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
