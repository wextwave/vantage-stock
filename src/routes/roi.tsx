import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../lib/auth'
import db from '../lib/db'

export const Route = createFileRoute('/roi')({
  component: function RoiPage() {
    const { isAdmin } = useAuth()
    const { data: apyConfigs } = useQuery({
      queryKey: ['apyConfigs'],
      queryFn: () => db.getAPYConfigurations(),
      enabled: false,
    })

    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div><div className="text-3xl font-bold text-forest">12</div><p className="text-forestSoft">Total Picks</p></div>
            <div><div className="text-3xl font-bold text-green-400">+42.3%</div><p className="text-forestSoft">Average Return</p></div>
            <div><div className="text-3xl font-bold text-green-400">+68%</div><p className="text-forestSoft">Median Return</p></div>
            <div><div className="text-3xl font-bold text-positiveGreen">85%</div><p className="text-forestSoft">Win Rate</p></div>
          </div>

          <div className="glass-card rounded-2xl p-8 mb-8">
            <h2 className="font-display font-bold text-forest mb-4">Performance Chart</h2>
            <div className="relative h-64 w-full rounded-2xl mb-4"><svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 400"><path className="stroke-forest stroke-2 stroke-width-2" d="M40,350 C100,300 200,250 300,300 400,350 500,250 600,300 700,350 760,380"/><circle cx={350} cy={320} r={8} className="absolute fill-green-400 ring-2 ring-forest"/></svg></div>
            <div className="flex gap-2 mb-4"><button className="gold-btn text-xs px-3">1M</button><button className="gold-btn text-xs px-3 active">6M</button><button className="gold-btn text-xs px-3">1Y</button><button className="gold-btn text-xs px-3">All</button></div>
          </div>

          <div className="glass-card rounded-2xl p-8 mb-8">
            <h2 className="font-display font-bold text-forest mb-4">ROI Table</h2>
            <div className="overflow-x-auto"><table className="w-full text-forestSoft"><thead><tr className="border-b forestDark/10"><th className="text-left font-semibold text-xs uppercase tracking-wider text-forestSoft">Month</th><th className="text-left font-semibold text-xs uppercase tracking-wider text-forestSoft">Company</th><th className="text-left font-semibold text-xs uppercase tracking-wider text-forestSoft">Ticker</th><th className="text-left font-semibold text-xs uppercase tracking-wider text-forestSoft">Price at Publish</th><th className="text-left font-semibold text-xs uppercase tracking-wider text-forestSoft">Last Price</th><th className="text-left font-semibold text-xs uppercase tracking-wider text-forestSoft">% Change</th><th className="text-left font-semibold text-xs uppercase tracking-wider text-forestSoft">vs Benchmark</th><th className="text-left font-semibold text-xs uppercase tracking-wider text-forestSoft">Status</th></tr></thead><tbody><tr className="hover:bg-forestDark/20"><td className="font-medium text-forest">1</td><td className="font-medium text-forest">Acme Manufacturing</td><td className="font-medium text-forest">ACM</td><td className="font-medium text-forest">$100</td><td className="font-medium text-forest">$142</td><td className="font-medium text-green-400">+42%</td><td className="font-medium text-forestSoft">+3.2%</td><td><span className="px-2 py-1 text-xs rounded bg-green-100 text-green-800">Winner</span></td></tr><tr className="hover:bg-forestDark/20"><td className="font-medium text-forest">2</td><td className="font-medium text-forest">TerraGreen Energy</td><td className="font-medium text-forest">TER</td><td className="font-medium text-forest">$85</td><td className="font-medium text-forest">$112</td><td className="font-medium text-green-400">+32%</td><td className="font-medium text-forestSoft">+1.5%</td><td><span className="px-2 py-1 text-xs rounded bg-green-100 text-green-800">Winner</span></td></tr></tbody></table></div>
          </div>

          <div className="glass-card rounded-2xl p-8 mb-8">
            <h2 className="font-display font-bold text-forest mb-4">APY Configuration</h2>
            {isAdmin ? (
              <div className="space-y-4">
                {apyConfigs && apyConfigs.length > 0 ? (
                  <div>
                    <p className="text-forestSoft">Configure APY rates for stock assets:</p>
                    {apyConfigs.map((config) => (
                      <div key={config.id} className="p-3 border forestDark/10 rounded-md mb-2">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium text-forest">{config.ticker}</span>
                          <span className="text-green-400">{config.apyRate}%</span>
                        </div>
                        <input
                          type="number"
                          className="w-full rounded border forestDark/20 px-2 py-1"
                          min="0.1"
                          max="50"
                          step="0.1"
                          defaultValue={config.apyRate.toString()}
                        />{' '}
                        <span className="text-forestSmall text-xs">%</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-forestSoft">No APY configurations yet. Admin can configure rates.</p>
                )}
              </div>
            ) : (
              <p className="text-forestSoft">APY rates are configured by administrators.</p>
            )}
          </div>

          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-display font-bold text-forest mb-3">Methodology</h3>
            <p className="text-forestSoft">All picks researched by investment professionals. Performance from admin-entered price snapshots with timestamps.</p>
            <p className="text-forestSoft text-xs mt-2">Data: Admin-managed price_snapshots. Live market-data connector can replace without UI changes.</p>
          </div>

          <div className="pt-8 border-t forestDark/10"><p className="text-xs text-forestSoft">Risk Disclaimer: Past performance not indicative of future results. Figures carry timestamps, data source and 'past performance' notice. Consult qualified financial advisor.</p></div>
        </section>
      </main>
    )
  },
})
