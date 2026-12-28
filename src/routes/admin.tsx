import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import db from '../lib/db'
import { useAuth } from '../lib/auth'

export const Route = createFileRoute('/admin')({
  component: function AdminDashboardPage() {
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
                You do not have permission to access the admin panel.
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

    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="display-title font-display font-bold text-4xl md:text-5xl lg:text-6xl text-forest mb-4">
              Admin Dashboard
            </h2>
            <p className="text-forestSoft text-lg leading-relaxed max-w-2xl mx-auto">
              Member management and transaction approval
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pending Deposits */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-bold text-forest mb-4">Pending Deposits</h3>
              <div className="space-y-4">
                <p className="text-forestSoft">Loading pending deposits...</p>
              </div>
            </div>

            {/* Pending Withdrawals */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-bold text-forest mb-4">Pending Withdrawals</h3>
              <div className="space-y-4">
                <p className="text-forestSoft">Loading pending withdrawals...</p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t forestDark/10">
            <p className="text-forestSoft text-sm">
              Admin tools for managing user deposits and withdrawals
            </p>
          </div>
        </section>
      </main>
    )
  },
})