import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../lib/auth'
import db from '../lib/db'
import { stakingRequestSchema, stakeEarningsSchema } from '../lib/zod'

export const Route = createFileRoute('/admin-rewards')({
  component: function AdminRewardsPage() {
    const { isAdmin } = useAuth()

    if (!isAdmin) {
      return (
        <main className="relative z-10 py-24">
          <section className="max-w-7xl mx-auto px-6">
            <div className="text-center py-20">
              <h2 className="text-3xl font-bold text-red-500 mb-4">Access Denied</h2>
              <p className="text-forestSoft text-lg">You do not have permission to access the rewards panel.</p>
              <button className="gold-btn mt-6 px-6 py-2" onClick={() => window.location.href = '/dashboard'}>Go to Dashboard</button>
            </div>
          </section>
        </main>
      )
    }

    const { data: users } = useQuery({
      queryKey: ['adminUsers'],
      queryFn: () => db.getUserProfiles(),
      enabled: false,
    })

    const { data: stakeEarnings } = useQuery({
      queryKey: ['stakeEarnings'],
      queryFn: () => db.getStakeEarnings(),
      enabled: false,
    })

    const handleAddReward = async (userId: string, amount: number) => {
      try {
        await db.createStakeEarnings({
          userId,
          stakeId: '', // Will be populated based on user's active stake
          rewardAmount: amount,
        })
        window.location.reload()
      } catch (error) {
        console.error('Failed to add reward:', error)
      }
    }

    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="display-title font-display font-bold text-4xl md:text-5xl lg:text-6xl text-forest mb-4">
              Admin Reward Management
            </h2>
            <p className="text-forestSoft text-lg leading-relaxed max-w-2xl mx-auto">
              Credit reward amounts to specific member stakes
            </p>
          </div>

          {/* Add Reward Form */}
          <div className="glass-card rounded-2xl p-8 mb-8">
            <h3 className="font-display font-bold text-forest mb-4">Add Reward to Stake</h3>
            <p className="text-forestSoft mb-4">Enter a reward amount to credit to a member's stake earnings</p>
            
            <div className="grid grid-cols-1 gap-4 mb-6">
              <div>
                <label className="block text-forestSoft text-sm mb-2">Member User ID</label>
                <input
                  type="text"
                  className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest"
                  placeholder="Enter user ID"
                />
              </div>
              <div>
                <label className="block text-forestSoft text-sm mb-2">Reward Amount</label>
                <input
                  type="number"
                  className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest"
                  placeholder="Enter amount"
                  min="1"
                />
              </div>
            </div>

            <button
              className="gold-btn w-full py-3 text-forest font-medium text-sm font-display tracking-wider"
              onClick={() => {
                const amountInput = document.querySelector('input[type="number"]') as HTMLInputElement
                const amount = parseFloat(amountInput?.value || '0')
                if (amount > 0) {
                  // Would need userId from context
                  alert(`Reward of $${amount} would be credited to the selected member's stake`)
                }
              }}
            >
              Credit Reward
            </button>
          </div>

          {/* Existing Stake Earnings */}
          <div className="glass-card rounded-2xl p-8">
            <h3 className="font-display font-bold text-forest mb-4">Recent Stake Earnings</h3>
            {stakeEarnings ? (
              <div className="space-y-3">
                {stakeEarnings.map((earnings) => (
                  <div
                    key={earnings.id}
                    className="p-3 border forestDark/10 rounded-lg"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-forest">
                        Reward: ${earnings.rewardAmount}
                      </span>
                      <span className="text-forestSmall text-forestSoft/70">
                        {new Date(earnings.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-forestSmall text-forestSoft/70">
                      User: {earnings.userId.substring(0, 8)}...
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-forestSoft">No stake earnings yet</p>
            )}
          </div>
        </section>
      </main>
    )
  },
})
