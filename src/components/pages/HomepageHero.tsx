import { cn } from '../../lib/utils'

export function HomepageHero() {
  return (
    <section className="relative py-24 md:py-32 bg-cream dark:bg-forestDark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="display-title md:text-6xl lg:text-7xl font-display font-bold tracking-tight leading-none mb-6">
              Invest with Conviction<br />
              Skip the Noise
            </h1>
            <p className="text-base text-forestSoft md:text-lg leading-relaxed mb-8">
              One expertly researched stock pick every month, explained in plain language.
              Quality businesses over quick gains for long-term growth.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => window.location.href = '/join'}
                className="gold-btn"
              >
                Join Stock of the Month Now
              </button>
              <button className="gold-outline-btn">
                Learn How It Works
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-xl bg-gray-200 dark:bg-gray-800 overflow-hidden">
              <div className="relative h-64 bg-white dark:bg-gray-700">
                <div className="absolute -top-2 -left-2 rounded-2xl p-6 bg-forestDark/80">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-display font-medium text-gold">STOCK OF THE MONTH</span>
                    <span className="h-4 w-4 rounded-full bg-gradient-to-br forest gold opacity-20" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-white">Acme Manufacturing Co.</h3>
                  <p className="text-sm text-gray-200">Ticker: ACM · Published: June 2025</p>
                  <p className="text-lg font-bold text-green-400 mt-2">+12.4%</p>
                </div>
              </div>
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-br forest gold opacity-20 rounded-full animate-spin" />
                <div className="absolute bottom-1/4 right-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-gradient-to-br gold forest opacity-10 rounded-full animate-spin" style={{ animationDelay: '0.2s' }} />
                <div className="absolute top-1/3 right-1/3 w-8 h-8 bg-gradient-to-br forest gold opacity-10 rounded-full animate-spin" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}