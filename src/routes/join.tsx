import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/join')({
  component: function JoinPage() {
    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="display-title font-display font-bold text-4xl md:text-5xl lg:text-6xl text-forest mb-4">
              Join Stock of the Month Now
            </h2>
            <p className="text-forestSoft text-lg leading-relaxed max-w-2xl mx-auto">
              Get one expertly researched stock pick every month, explained in plain language.
              Skip the noise and invest with conviction.
            </p>
          </div>

          <div className="grid max-w-4xl mx-auto grid-cols-1 gap-6">
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-bold text-forest mb-4">Sign Up with Email</h3>
              <p className="text-forestSoft text-sm">
                Create an account with your email and password to start receiving our monthly stock picks.
              </p>
              {/* Auth form will be integrated with platform auth */}
            </div>

            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-bold text-forest mb-4">Continue with Google</h3>
              <p className="text-forestSoft text-sm">
                Sign in with Google to quickly create your account and start your subscription.
              </p>
              {/* Google OAuth button */}
              <button
                className="w-full gold-btn py-3 text-forest font-medium text-sm font-display tracking-wider"
              >
                Continue with Google
              </button>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t forestDark/10">
            <p className="text-forestSoft text-sm">
              Already a member? <a href="/dashboard" className="text-gold font-medium">Sign in to Dashboard</a>
            </p>
          </div>
        </section>
      </main>
    )
  },
})