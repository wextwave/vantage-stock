import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard')({
  component: function DashboardPage() {
    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="display-title font-display font-bold text-4xl md:text-5xl lg:text-6xl text-forest mb-4">
              Dashboard
            </h2>
            <p className="text-forestSoft text-lg leading-relaxed max-w-2xl mx-auto">
              Your member dashboard with the current stock pick, performance tracking, and more.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {/* Featured Stock Card */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-bold text-forest mb-4">Stock of the Month</h3>
              <div className="mb-4">
                <p className="text-2xl font-bold text-gold">Acme Manufacturing Co.</p>
                <p className="text-sm text-forestSoft">Ticker: ACM · Published: June 2025</p>
              </div>
              <p className="text-forestSoft">
                +12.4% performance since publish
              </p>
              <button className="gold-btn mt-4 w-full">
                Read Full Analysis
              </button>
            </div>

            {/* Staking Dashboard */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-bold text-forest mb-4">Staking</h3>
              <div className="space-y-4">
                <p className="text-forestSoft">Staked Assets</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-forestDark/20 rounded-xl p-3">
                    <p className="text-forestSoft text-sm">Current Stake</p>
                    <p className="text-2xl font-bold text-gold">$2,500.00</p>
                  </div>
                  <div className="bg-forestDark/20 rounded-xl p-3">
                    <p className="text-forestSoft text-sm">Pending Rewards</p>
                    <p className="text-2xl font-bold text-green-400">$150.50</p>
                  </div>
                </div>
                <p className="text-forestSoft">Reward Rate: 6.0% APY</p>
              </div>
            </div>

            {/* Action Checklist */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-bold text-forest mb-4">Action Checklist</h3>
              <ul className="space-y-3 text-forestSoft">
                <li className="flex items-start gap-3">
                  <span className="w-4 h-4 rounded-full bg-positiveGreen flex items-center justify-center flex-shrink-0">✓</span>
                  <span>Read the full report</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-4 h-4 rounded-full bg-positiveGreen flex items-center justify-center flex-shrink-0">○</span>
                  <span>Review risks</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-4 h-4 rounded-full bg-positiveGreen flex items-center justify-center flex-shrink-0">○</span>
                  <span>Add to watchlist</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-4 h-4 rounded-full bg-positiveGreen flex items-center justify-center flex-shrink-0">○</span>
                  <span>Set price alert</span>
                </li>
              </ul>
            </div>

            {/* Performance Snapshot */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-bold text-forest mb-4">Performance Snapshot</h3>
              <div className="text-3xl font-bold text-green-400">+12.4%</div>
              <p className="text-forestSoft">Average Return</p>
              <p className="text-xs text-forestSoft">Win Rate: 65%</p>
            </div>
          </div>

          {/* CTA Buttons - Deposit and Withdrawal */}
          <div className="mt-8 pt-8 border-t forestDark/10">
            <h3 className="font-display font-bold text-forest mb-4">Your Account</h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                className="gold-btn flex-1 py-3 text-forest font-medium text-sm font-display tracking-wider"
                onClick={() => window.location.href = '/transactions'}
              >
                Deposit
              </button>
              <button
                className="gold-outline-btn flex-1 py-3 text-forest font-medium text-sm font-display tracking-wider"
                onClick={() => window.location.href = '/withdrawal'}
              >
                Withdrawal
              </button>
            </div>
            <p className="mt-2 text-forestSoft text-sm">
              $299/year • Cancel anytime • 30-day money-back guarantee
            </p>
          </div>

          <div className="mt-8 pt-8 border-t forestDark/10">
            <p className="text-forestSoft text-sm">
              Not a member yet? <a href="/join" className="text-gold font-medium">Join Now</a>
            </p>
          </div>
        </section>
      </main>
    )
  },
})
