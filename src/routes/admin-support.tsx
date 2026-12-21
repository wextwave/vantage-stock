import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../lib/auth'
import db from '../lib/db'
import { userMessageSchema } from '../lib/zod'

export const Route = createFileRoute('/admin-support')({
  component: function AdminSupportPage() {
    const { isAdmin } = useAuth()

    if (!isAdmin) {
      return (
        <main className="relative z-10 py-24">
          <section className="max-w-7xl mx-auto px-6">
            <div className="text-center py-20">
              <h2 className="text-3xl font-bold text-red-500 mb-4">Access Denied</h2>
              <p className="text-forestSoft text-lg">You do not have permission to access the support panel.</p>
              <button className="gold-btn mt-6 px-6 py-2" onClick={() => window.location.href = '/dashboard'}>Go to Dashboard</button>
            </div>
          </section>
        </main>
      )
    }

    const { data: conversations } = useQuery(
      ['supportConversations'],
      () => db.getUserMessages(''), // Get all messages
      { enabled: false }
    )

    const handleSendReply = async (conversationId: string, reply: string) => {
      try {
        await db.createUserMessage({
          userId: localStorage.getItem('userId') || '',
          message: reply,
          type: 'outgoing', // Admin outgoing
        })
        window.location.reload()
      } catch (error) {
        console.error('Failed to send reply:', error)
      }
    }

    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="display-title font-display font-bold text-4xl md:text-5xl lg:text-6xl text-forest mb-4">
              Live Support Inbox
            </h2>
            <p className="text-forestSoft text-lg leading-relaxed max-w-2xl mx-auto">
              View and reply to member conversations
            </p>
          </div>

          {/* Conversations List */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Active Conversations */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display font-bold text-forest mb-4">Active Conversations</h3>
              {conversations ? (
                <div className="space-y-3">
                  {conversations
                    .filter((msg) => msg.type === 'incoming')
                    .map((msg) => (
                      <div
                        key={msg.id}
                        className="p-3 border forestDark/10 rounded-lg hover:bg-forest/5 cursor-pointer"
                        onClick={() => window.alert(`Opening conversation with: ${msg.message.substring(0, 20)}...`)
                      }
                      >
                        <p className="font-medium text-forest">
                          {msg.message.substring(0, 50)}{msg.message.length > 50 ? '...' : ''}
                        </p>
                        <p className="text-forestSmall text-forestSoft/70">
                          {new Date(msg.createdAt).toLocaleTimeString()}
                        </p>
                      </div>
                    ))}
                </div>
              ) : (
                <p className="text-forestSoft">No active conversations</p>
              )}
            </div>

            {/* Pending Members */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display font-bold text-forest mb-4">Pending Members</h3>
              <p className="text-forestSoft">Members waiting for response</p>
              <p className="text-forestSoft text-sm">No pending members at this time</p>
            </div>

            {/* Recent Activity */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display font-bold text-forest mb-4">Recent Activity</h3>
              <p className="text-forestSoft">Active sessions and replies</p>
            </div>
          </div>

          {/* Conversation Thread */}
          <div className="glass-card rounded-2xl p-8">
            <h3 className="font-display font-bold text-forest mb-4">Conversation Thread</h3>
            <p className="text-forestSoft">Select a conversation to view thread</p>
            <p className="text-forestSoft text-sm mt-2">
              Members can send messages and history is retained for all conversations
            </p>
          </div>
        </section>
      </main>
    )
  },
})
