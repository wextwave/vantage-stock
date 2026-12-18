import { cn } from '../../lib/utils'

export function HomepageCTA() {
  return (
    <section className="py-24 md:py-32 bg-forestDark/80 dark:bg-forestDark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h2 className="display-title font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-4">
            Your Monthly Expert Pick Awaits
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of investors who skip the noise and invest with conviction.
            One quality business per month, delivered to your Dashboard.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => window.location.href = '/join'}
              className="gold-btn sm:mx-auto"
            >
              Join Stock of the Month Now
            </button>
            <button
              onClick={() => window.location.href = '/about'}
              className="gold-outline-btn sm:mx-auto"
            >
              Learn More
            </button>
          </div>
          <p className="mt-4 text-sm text-gray-400">
            $299/year • Cancel anytime • 30-day money-back guarantee
          </p>
        </div>
      </div>
      <div className="absolute top-8 right-8">
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 text-forest font-medium">
            <span className="w-2 h-2 rounded-full bg-forest" />
            New Pick Available
          </span>
        </div>
      </div>
    </section>
  )
}