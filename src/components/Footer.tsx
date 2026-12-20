import { cn } from '../lib/utils'

export default function Footer() {
  return (
    <footer className="site-footer pt-8 pb-6 mt-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <span className="text-sm font-display text-forest-soft">Vantage Stock Home • Expertly researched stock picks every month</span>

          <div className="flex gap-6">
            <a href="#how-it-works" className="nav-link text-forest-soft hover:text-forest">How It Works</a>
            <a href="#what-included" className="nav-link text-forest-soft hover:text-forest">What's Included</a>
            <a href="#membership" className="nav-link text-forest-soft hover:text-forest">Membership</a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 text-xs text-forest-soft">
          <a href="/terms" className="hover:underline">Terms of Us0e</a>
          <a href="/privacy" className="hover:underline">Privacy Policy</a>
          <a href="/disclaimer" className="hover:underline">Risk Disclosure</a>
        </div>

        <div className="mt-4 md:mt-0 text-xs text-forest-soft">
          © {new Date().getFullYear()} Vantage Stock Home. All rights reserved.
        </div>
      </div>
    </footer>
  )
}