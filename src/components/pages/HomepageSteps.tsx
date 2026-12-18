import { cn } from '../../lib/utils'

export function HomepageSteps() {
  return (
    <section className="py-16 md:py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="display-title font-display font-bold text-forest md:text-3xl">01 02 03</h2>
          <p className="text-forestSoft max-w-xl mx-auto">Three simple steps to invest with conviction</p>
        </div>

        <div className="grid max-w-5xl mx-auto grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card rounded-2xl p-8 text-center transform hover:translate-y-2 transition">
            <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-gradient-to-br forest gold forestDark via-gold flex items-center justify-center">
              <span className="text-3xl font-display font-bold text-forest">01</span>
            </div>
            <h3 className="text-xl font-display font-bold text-forest mb-2">Pick Your Stock</h3>
            <p className="text-forestSoft text-sm">Our team researches and selects one quality business each month</p>
          </div>

          <div className="glass-card rounded-2xl p-8 text-center transform hover:translate-y-2 transition">
            <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-gradient-to-br lagoon palm via-lagoon flex items-center justify-center">
              <span className="text-3xl font-display font-bold text-lagoon">02</span>
            </div>
            <h3 className="text-xl font-display font-bold text-lagoon">Review the Analysis</h3>
            <p className="text-lagoonSoft text-sm">Read the full thesis, TL;DR bullets, and risk assessment</p>
          </div>

          <div className="glass-card rounded-2xl p-8 text-center transform hover:translate-y-2 transition">
            <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-gradient-to-br positiveGreen amberWarning via-positiveGreen flex items-center justify-center">
              <span className="text-3xl font-display font-bold text-positiveGreen">03</span>
            </div>
            <h3 className="text-xl font-display font-bold text-positiveGreen">Start Investing</h3>
            <p className="text-positiveGreenSoft text-sm">Join the member Dashboard and start investing with conviction</p>
          </div>
        </div>
      </div>
    </section>
  )
}