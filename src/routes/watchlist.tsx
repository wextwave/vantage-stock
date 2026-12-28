import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/watchlist')({
  component: function WatchlistPage() {
    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="glass-card rounded-2xl p-8">
            <h2 className="font-display font-bold text-forest mb-3">Watchlist</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-forestSoft text-sm mb-2">Add Ticker to Watchlist</label>
                <input
                  type="text"
                  className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest"
                  placeholder="AAPL, TSLA, GOOGL"
                />
              </div>
              <button className="gold-btn w-full py-3">
                Add Ticker
              </button>
            </div>

            <div className="space-y-4 text-forestSoft">
              <h3 className="font-display font-bold text-forest mb-2">Your Watchlist</h3>
              <p className="text-forestSoft">No tickers added yet</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Loading watchlist...</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    )
  },
})