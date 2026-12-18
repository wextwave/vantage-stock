import { useEffect, useState } from 'react'

export function OnboardingTour() {
  const [showTour, setShowTour] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowTour(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  if (!showTour) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full mx-8 transform scale-95">
        <h3 className="text-xl font-display font-bold text-forest mb-4">Welcome to Vantage!</h3>
        <p className="text-forestSoft text-sm mb-6">
          You're all set up. Let's give you a quick tour of your dashboard.
        </p>
        <div className="space-y-4">
          <p className="text-forestSoft text-sm">1. Your Stock of the Month card shows the current pick with price data and performance.</p>
          <p className="text-forestSoft text-sm">2. The TL;DR panel has 3-5 key risk bullets you can expand.</p>
          <p className="text-forestSoft text-sm">3. The action checklist tracks your progress (read report, review risks, add to watchlist, set price alert).</p>
          <p className="text-forestSoft text-sm">4. Performance snapshot shows your total return, average return, and win rate.</p>
          <p className="text-forestSoft text-sm">5. Past picks list and next pick countdown help you plan ahead.</p>
          <p className="text-forestSoft text-sm">6. Latest notifications keep you informed.</p>
        </div>
        <div className="flex gap-3 pt-6">
          <button onClick={() => setShowTour(false)} className="gold-btn flex-1">
            Got it!
          </button>
          <button onClick={() => setShowTour(false)} className="gold-outline-btn flex-1">
            Skip
          </button>
        </div>
      </div>
    </div>
  )
}