import { cn } from '../../lib/utils'

export function HomepagePillars() {
  return (
    <section className="py-16 md:py-20 bg-forestDark/20 dark:bg-forestDark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-3 gap-6">
          <div className="glass-card rounded-xl p-6 text-center">
            <div className="w-14 h-14 mx-auto mb-6 rounded-xl bg-gradient-to-br gold forest via-gold flex items-center justify-center">
              <span className="text-3xl font-display font-bold text-gold">&#x2713;</span>
            </div>
            <h3 className="text-xl font-display font-bold text-forest">Plain Language</h3>
            <p className="text-forestSoft text-sm">No jargon, no hype - just clear explanations you can understand</p>
          </div>

          <div className="glass-card rounded-xl p-6 text-center">
            <div className="w-14 h-14 mx-auto mb-6 rounded-xl bg-gradient-to-br positiveGreen amberWarning via-positiveGreen flex items-center justify-center">
              <span className="text-3xl font-display font-bold text-positiveGreen">&#x2713;</span>
            </div>
            <h3 className="text-xl font-display font-bold text-positiveGreen">Quality Over Hype</h3>
            <p className="text-positiveGreenSoft text-sm">Focus on sustainable businesses for long-term growth</p>
          </div>

          <div className="glass-card rounded-xl p-6 text-center">
            <div className="w-14 h-14 mx-auto mb-6 rounded-xl bg-gradient-to-br negativeRed amberWarning via-negativeRed flex items-center justify-center">
              <span className="text-3xl font-display font-bold text-negativeRed">&#x2713;</span>
            </div>
            <h3 className="text-xl font-display font-bold text-negativeRed">Transparency</h3>
            <p className="text-negativeRedSoft text-sm">Honest performance tracking, no hard-coded numbers</p>
          </div>
        </div>
      </div>
    </section>
  )
}