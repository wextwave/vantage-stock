import { cn } from '../../lib/utils'

export function HomepageBusinesses() {
  return (
    <section className="py-12 md:py-16 bg-forestDark/50 dark:bg-forestDark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          <h2 className="display-title font-display font-bold text-forest md:text-3xl">Businesses We've Researched</h2>
          <span className="text-sm font-display text-gold uppercase tracking-wider">120+ since 2020</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((index) => (
            <div
              key={index}
              className="glass-card rounded-xl p-4 text-center hover:translate-y-2 transition"
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-br forest gold opacity-20" />
              <p className="text-sm font-medium text-forest">{index}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}