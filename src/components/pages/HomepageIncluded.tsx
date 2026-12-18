import { cn } from '../../lib/utils'

export function HomepageIncluded() {
  return (
    <section className="py-16 md:py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="display-title font-display font-bold text-forest md:text-3xl mb-6">What's Included</h2>
            <p className="text-forestSoft text-lg leading-relaxed mb-8">
              Full access to every month's expert pick, performance tracking, and member community.
            </p>
            <ul className="space-y-4 text-forestSoft">
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-positiveGreen flex items-center justify-center flex-shrink-0">✓</div>
                <div>
                  <strong>Monthly Stock Pick</strong><br />
                  One expertly researched stock pick every month
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-positiveGreen flex items-center justify-center flex-shrink-0">✓</div>
                <div>
                  <strong>Full Analysis Report</strong><br />
                  Thesis summary, key metrics, risks, and investment overview
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-positiveGreen flex items-center justify-center flex-shrink-0">✓</div>
                <div>
                  <strong>Performance Tracking</strong><br />
                  Track every pick's ROI from publish date
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-positiveGreen flex items-center justify-center flex-shrink-0">✓</div>
                <div>
                  <strong>ROI Page</strong><br />
                  Total picks, average return, win rate, benchmark comparison
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-positiveGreen flex items-center justify-center flex-shrink-0">✓</div>
                <div>
                  <strong>Watchlist & Alerts</strong><br />
                  Add tickers, set price alerts, track progress
                </div>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <div className="glass-card rounded-xl p-6 h-full">
              <h3 className="font-display font-bold text-forest mb-4">How It Works</h3>
              <ol className="list-decimal list-inside space-y-3 text-forestSoft">
                <li>Subscribe to the monthly pick</li>
                <li>Receive your first pick on the 1st of the month</li>
                <li>Read the full analysis in plain language</li>
                <li>Track performance on the ROI page</li>
                <li>Add to your watchlist and set alerts</li>
              </ol>
            </div>

            <div className="glass-card rounded-xl p-6 h-full">
              <h3 className="font-display font-bold text-forest mb-4">Pricing</h3>
              <p className="text-3xl font-display font-bold text-gold mb-2">$299 / Year</p>
              <p className="text-forestSoft">
                One year of expertly researched stock picks, delivered monthly
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}