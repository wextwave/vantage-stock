import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard')({
  component: function DashboardPage() {
    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <h2 className="display-title font-display font-bold text-4xl md:text-5xl lg:text-6xl text-forest mb-0">
                Vantage Stock Holdings
              </h2>
            </div>
            <p className="text-forestSoft text-lg leading-relaxed max-w-2xl mx-auto">
              Your member dashboard with the current stock pick, performance tracking, and more.
            </p>
          </div>

          {/* Real-time Header Metrics - tight spacing */}
          <div className="glass-card rounded-2xl p-6 mb-6 border-forestDark/10">
            <div className="grid grid-cols-2 gap-4 mb-4">
              {/* At Publish - Account Balance */}
              <div>
                <p className="text-forestSoft text-xs uppercase tracking-wider mb-1">At Publish</p>
                <div className="text-2xl font-display font-bold text-gold">$2,500.00</div>
                <p className="text-forestSoft text-xs">Account Balance</p>
              </div>
              {/* Last Price - Staking Reward Balance */}
              <div>
                <p className="text-forestSoft text-xs uppercase tracking-wider mb-1">Last Price</p>
                <div className="text-2xl font-display font-bold text-green-400">$150.50</div>
                <p className="text-forestSoft text-xs">Staking Rewards</p>
              </div>
            </div>
            <p className="text-forestSoft text-xs text-forestSoft/60">Real-time values updated live</p>
          </div>

          {/* Featured Stock Card */}
          <div className="glass-card rounded-2xl p-6 mb-6 border-forestDark/10">
            <h3 className="font-display font-bold text-forest mb-3">Stock of the Month</h3>
            <div className="mb-3">
              <p className="text-2xl font-bold text-gold">Acme Manufacturing Co.</p>
              <p className="text-sm text-forestSoft">Ticker: ACM · Published: June 2025</p>
            </div>
            <p className="text-forestSoft">
              +12.4% performance since publish
            </p>
            <button className="gold-btn w-full py-2 text-forest font-medium text-sm font-display tracking-wider">
              Read Full Analysis
            </button>
          </div>

          {/* Staking Dashboard - compact layout */}
          <div className="glass-card rounded-2xl p-6 mb-6 border-forestDark/10">
            <h3 className="font-display font-bold text-forest mb-3">Staking</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div>
                <p className="text-forestSoft text-xs">Staked Assets</p>
                <p className="font-medium text-forest">$2,500.00</p>
              </div>
              <div>
                <p className="text-forestSoft text-xs">Pending Rewards</p>
                <p className="font-medium text-green-400">$150.50</p>
              </div>
            </div>
            <p className="text-forestSoft text-xs">Reward Rate: 6.0% APY</p>
          </div>

          {/* Action Checklist - compact */}
          <div className="glass-card rounded-2xl p-6 mb-6 border-forestDark/10">
            <h3 className="font-display font-bold text-forest mb-3">Action Checklist</h3>
            <ul className="space-y-2 text-forestSmall text-forestSoft">
              <li className="flex items-start gap-2">
                <span className="w-3 h-3 rounded-full bg-positiveGreen flex items-center justify-center flex-shrink-0">✓</span>
                <span>Read the full report</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-3 h-3 rounded-full bg-positiveGreen flex items-center justify-center flex-shrink-0">○</span>
                <span>Review risks</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-3 h-3 rounded-full bg-positiveGreen flex items-center justify-center flex-shrink-0">○</span>
                <span>Add to watchlist</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-3 h-3 rounded-full bg-positiveGreen flex items-center justify-center flex-shrink-0">○</span>
                <span>Set price alert</span>
              </li>
            </ul>
          </div>

          {/* Performance Snapshot - compact */}
          <div className="glass-card rounded-2xl p-6 mb-6 border-forestDark/10">
            <h3 className="font-display font-bold text-forest mb-3">Performance Snapshot</h3>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-green-400">+12.4%</div>
              <span className="text-forestSoft">Average Return</span>
            </div>
            <p className="text-forestSoft text-xs">Win Rate: 65%</p>
          </div>

          {/* CTA Buttons */}
          <div className="mt-6 pt-6 border-t forestDark/10">
            <h3 className="font-display font-bold text-forest mb-3">Your Account</h3>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                className="gold-btn flex-1 py-2 text-forest font-medium text-sm font-display tracking-wider"
                onClick={() => window.location.href = '/transactions'}
              >
                Deposit
              </button>
              <button
                className="gold-outline-btn flex-1 py-2 text-forest font-medium text-sm font-display tracking-wider"
                onClick={() => window.location.href = '/withdrawal'}
              >
                Withdrawal
              </button>
            </div>
            <p className="text-forestSoft text-xs">
              $299/year • Cancel anytime • 30-day money-back guarantee
            </p>
          </div>

          <div className="mt-4 pt-4 border-t forestDark/10">
            <p className="text-forestSoft text-xs">
              Not a member yet? <a href="/join" className="text-gold font-medium">Join Now</a>
            </p>
          </div>
        </section>
      </main>
    )
  },
})
