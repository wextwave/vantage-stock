import { cn } from '../lib/utils'
import { useLocation, useNavigate } from '@tanstack/react-router'
import { BellIcon, UserIcon, LogOutIcon } from 'lucide-react'

export default function Header() {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <header className="border-b forestDark/10 backdrop-blur-lg fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-black/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl font-display font-bold tracking-wider text-forest">Vantage</span>
          <span className="text-base font-display text-gold">Stock</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#how-it-works" className={cn(
            'nav-link text-forest-soft hover:text-forest',
            location.pathname === '/how-it-works' && 'is-active'
          )}>
            How It Works
          </a>
          <a href="#what-included" className={cn(
            'nav-link text-forest-soft hover:text-forest',
            location.pathname === '/what-included' && 'is-active'
          )}>
            What's Included
          </a>
          <a href="#membership" className={cn(
            'nav-link text-forest-soft hover:text-forest',
            location.pathname === '/membership' && 'is-active'
          )}>
            Membership
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/join')}
            className="gold-btn"
          >
            Join Stock of the Month Now
          </button>
        </div>
      </div>
    </header>
  )
}