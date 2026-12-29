import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../lib/auth'
import db from '../lib/db'
import { messageBroadcastSchema, userMessageSchema } from '../lib/zod'

export const Route = createFileRoute('/notifications')({
  component: function NotificationsPage() {
    const { isAdmin } = useAuth()

    if (!isAdmin) {
      return (
        <main className="relative z-10 py-24">
          <section className="max-w-7xl mx-auto px-6">
            <div className="text-center py-20">
              <h2 className="text-3xl font-bold text-red-500 mb-4">Access Denied</h2>
              <p className="text-forestSoft text-lg">You do not have permission to access the notifications panel.</p>
              <button className="gold-btn mt-6 px-6 py-2" onClick={() => window.location.href = '/dashboard'}>Go to Dashboard</button>
            </div>
          </section>
        </main>
      )
    }

    const { data: broadcasts } = useQuery({
      queryKey: ['messageBroadcasts'],
      queryFn: () => db.getMessageBroadcasts(true),
      enabled: false,
    })

    const { data: userMessages } = useQuery({
      queryKey: ['userMessages'],
      queryFn: () => db.getUserMessages(localStorage.getItem('userId') || ''),
      enabled: false,
    })

    const handleCreateBroadcast = () => {
      const title = prompt('Enter broadcast title:')
      const content = prompt('Enter broadcast content:')
      if (title && content) {
        db.createMessageBroadcast({
          adminId: localStorage.getItem('userId') || '',
          title,
          content,
          targetUserId: null, // Broadcast to all
        })
        window.location.reload()
      }
    }

    const handleDeleteBroadcast = (broadcastId: string) => {
      db.updateMessageBroadcast(broadcastId, { isActive: false })
      window.location.reload()
    }

    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="display-title font-display font-bold text-4xl md:text-5xl lg:text-6xl text-forest mb-4">
              Message Broadcast
            </h2>
            <p className="text-forestSoft text-lg leading-relaxed max-w-2xl mx-auto">
              Admin messages and notices for users
            </p>
          </div>

          {/* Create Broadcast Form */}
          <div className="glass-card rounded-2xl p-8 mb-8">
            <h3 className="font-display font-bold text-forest mb-4">Create Broadcast Message</h3>
            <p className="text-forestSoft mb-4">Send a message to all users or a specific user</p>
            
            <button
              className="gold-btn w-full py-3 text-forest font-medium text-sm font-display tracking-wider"
              onClick={handleCreateBroadcast}
            >
              Create New Broadcast
            </button>
          </div>

          {/* Broadcast Messages List */}
          {isAdmin && broadcasts ? (
            <div className="glass-card rounded-2xl p-8 mb-8">
              <h3 className="font-display font-bold text-forest mb-4">Active Broadcasts</h3>
              {broadcasts.length > 0 ? (
                <div className="space-y-4">
                  {broadcasts.map((broadcast) => (
                    <div key={broadcast.id} className="p-4 border forestDark/10 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-medium text-forest">{broadcast.title}</p>
                          <p className="text-forestSoft text-sm">{broadcast.createdAt.toLocaleDateString()}</p>
                        </div>
                        {broadcast.targetUserId ? (
                          <span className="text-forestSmall text-forestSoft/70">Target: Specific User</span>
                        ) : (
                          <span className="text-forestSmall text-forestSoft/70">Target: All Users</span>
                        )}
                      </div>
                      <p className="text-forestSoft">{broadcast.content.substring(0, 100)}{broadcast.content.length > 100 ? '...' : ''}</p>
                      {broadcast.targetUserId ? (
                        <button
                          className="gold-outline-btn text-xs px-2 py-1 rounded"
                          onClick={handleDeleteBroadcast.bind(null, broadcast.id)}
                        >
                          Delete
                        </button>
                      ) : (
                        <span className="text-forestSmall text-forestSoft/70">(Broadcast to all - cannot delete individually)</span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-forestSoft">No active broadcasts</p>
              )}
            </div>
          ) : null}

          {/* User Messages */}
          <div className="glass-card rounded-2xl p-8">
            <h3 className="font-display font-bold text-forest mb-4">Your Messages</h3>
            {userMessages ? (
              <div className="space-y-3">
                {userMessages.map((msg) => (
                  <div key={msg.id} className="p-3 border forestDark/10 rounded-lg">
                    <p className="font-medium text-forest {msg.type === 'outgoing' ? 'text-forest' : 'text-gold'}">
                      {msg.message}
                    </p>
                    <p className="text-forestSmall text-forestSoft/70">
                      {new Date(msg.createdAt).toLocaleTimeString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-forestSoft">No messages yet</p>
            )}
          </div>
        </section>
      </main>
    )
  },
})
