import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/alerts')({
  component: function AlertsPage() {
    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="glass-card rounded-2xl p-8">
            <h2 className="font-display font-bold text-forest mb-3">Price Alerts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-forestSoft text-sm mb-2">Set Price Alert</label>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest"
                    placeholder="Ticker (e.g., AAPL)"
                  />
                  <input
                    type="number"
                    className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest"
                    placeholder="Price"
                  />
                </div>
                <select className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest appearance-none">
                  <option>Above</option>
                  <option>Below</option>
                </select>
              </div>
              <button className="gold-btn w-full py-3">Create Alert</button>
            </div>

            <div className="space-y-4 text-forestSoft">
              <h3 className="font-display font-bold text-forest mb-2">Active Alerts</h3>
              <p className="text-forestSoft">No active alerts</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Loading alerts...</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    )
  },
})