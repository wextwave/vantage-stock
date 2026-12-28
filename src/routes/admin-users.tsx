import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../lib/auth'
import db from '../lib/db'

export const Route = createFileRoute('/admin-users')({
  component: function AdminUsersPage() {
    const { isAdmin } = useAuth()

    // If user is not admin, show access denied
    if (!isAdmin) {
      return (
        <main className="relative z-10 py-24">
          <section className="max-w-7xl mx-auto px-6">
            <div className="text-center py-20">
              <h2 className="text-3xl font-bold text-red-500 mb-4">
                Access Denied
              </h2>
              <p className="text-forestSoft text-lg">
                You do not have permission to access the user management panel.
              </p>
              <button
                className="gold-btn mt-6 px-6 py-2"
                onClick={() => window.location.href = '/dashboard'}
              >
                Go to Dashboard
              </button>
            </div>
          </section>
        </main>
      )
    }

    const { data: users } = useQuery({
      queryKey: ['userProfiles'],
      queryFn: () => db.getUserProfiles(),
      enabled: false,
    })

    const { data: balances } = useQuery({
      queryKey: ['userBalances'],
      queryFn: () => db.getUserBalance('currentUser'),
      enabled: false,
    })

    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="display-title font-display font-bold text-4xl md:text-5xl lg:text-6xl text-forest mb-4">
              User Management
            </h2>
            <p className="text-forestSoft text-lg leading-relaxed max-w-2xl mx-auto">
              Manage member accounts and balances
            </p>
          </div>

          {/* Summary Stats */}
          {balances && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="glass-card rounded-2xl p-6 text-center">
                <div className="text-3xl font-display font-bold text-gold">$0</div>
                <p className="text-forestSoft">Total Balance</p>
              </div>
              <div className="glass-card rounded-2xl p-6 text-center">
                <div className="text-3xl font-display font-bold text-green-400">0</div>
                <p className="text-forestSoft">Active Users</p>
              </div>
              <div className="glass-card rounded-2xl p-6 text-center">
                <div className="text-3xl font-display font-bold text-red-400">0</div>
                <p className="text-forestSoft">Pending</p>
              </div>
            </div>
          )}

          {/* Users Table */}
          {users && users.length > 0 ? (
            <div className="glass-card rounded-2xl p-8 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b forestDark/10">
                    <th className="text-left text-forestSoft font-medium px-6 py-3">User</th>
                    <th className="text-left text-forestSoft font-medium px-6 py-3">Email</th>
                    <th className="text-center text-forestSoft font-medium px-6 py-3">Balance</th>
                    <th className="text-center text-forestSoft font-medium px-6 py-3">Pending Deposits</th>
                    <th className="text-center text-forestSoft font-medium px-6 py-3">Pending Withdrawals</th>
                    <th className="text-center text-forestSoft font-medium px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => {
                    const userBalance = balances?.currentBalance ?? 0
                    return (
                      <tr key={user.id} className="border-b forestDark/10 hover:bg-forest/5">
                        <td className="font-medium text-forest px-6 py-4">
                          {user.displayName || user.email?.split('@')[0] || 'No Name'}
                        </td>
                        <td className="text-forestSoft px-6 py-4">
                          {user.email || 'No Email'}
                        </td>
                        <td className="text-center px-6 py-4">
                          <span className="text-gold font-medium">${userBalance}</span>
                        </td>
                        <td className="text-center px-6 py-4">
                          <span className="text-forestSoft">Loading...</span>
                        </td>
                        <td className="text-center px-6 py-4">
                          <span className="text-forestSoft">Loading...</span>
                        </td>
                        <td className="text-center px-6 py-4">
                          <button
                            className="gold-outline-btn text-xs px-3 py-1 rounded"
                            onClick={() => {
                              // Navigate to balance adjustment for this user
                              window.location.href = `/admin-users/${user.id}/adjust`
                            }}
                          >
                            Adjust Balance
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-8 text-center">
              <p className="text-forestSoft mb-4">
                No users found. Users will appear here after they join.
              </p>
              <button
                className="gold-btn px-6 py-2"
                onClick={() => window.location.href = '/join'}
              >
                Join as First Member
              </button>
            </div>
          )}

          <div className="mt-8 pt-8 border-t forestDark/10">
            <p className="text-forestSoft text-sm">
              <a href="/dashboard" className="text-gold font-medium">Back to Dashboard</a>
            </p>
          </div>
        </section>
      </main>
    )
  },
})