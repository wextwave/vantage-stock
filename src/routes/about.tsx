import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: function AboutPage() {
    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="display-title font-display font-bold text-forest md:text-3xl">About Vantage Stock Home</h2>
            <p className="text-forestSoft text-lg leading-relaxed max-w-2xl mx-auto">
              We deliver one expertly researched stock pick every month, explained in plain language,
              so members can skip the noise and invest with conviction.
            </p>
          </div>

          <div className="grid max-w-4xl mx-auto grid-cols-1 gap-6">
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-bold text-forest mb-4">How It Works</h3>
              <ol className="list-decimal list-inside space-y-3 text-forestSoft">
                <li>Subscribe to the monthly pick</li>
                <li>Receive your first pick on the 1st of the month</li>
                <li>Read the full analysis in plain language</li>
                <li>Track performance on the ROI page</li>
                <li>Add to your watchlist and set alerts</li>
              </ol>
            </div>

            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-bold text-forest mb-4">Pricing</h3>
              <p className="text-3xl font-display font-bold text-gold mb-2">$299 / Year</p>
              <p className="text-forestSoft">
                One year of expertly researched stock picks, delivered monthly
              </p>
            </div>

            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-bold text-forest mb-4">What's Included</h3>
              <ul className="space-y-3 text-forestSoft">
                <li>Monthly Stock Pick</li>
                <li>Full Analysis Report</li>
                <li>Performance Tracking</li>
                <li>ROI Page</li>
                <li>Watchlist & Alerts</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    )
  },
})