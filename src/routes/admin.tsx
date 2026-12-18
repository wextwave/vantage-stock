import { createFileRoute } from '@tanstack/react-router'
import db from '../lib/db'

export const Route = createFileRoute('/admin')({
  component: function AdminDashboardPage() {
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
            {/* Pending Deposits */ leveraging pending transactions from DB */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-bold text-forest mb-4">Pending Deposits</h3>
              <div className="space-y-4">
                {/* Will be populated dynamically */}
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