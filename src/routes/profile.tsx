import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../lib/auth'
import db from '../lib/db'
import { userProfileSchema } from '../lib/zod'

export const Route = createFileRoute('/profile')({
  component: function ProfilePage() {
    const { isAdmin } = useAuth()
    const { data: userProfile } = useQuery({
      queryKey: ['userProfile'],
      queryFn: () => db.getUserProfile(localStorage.getItem('userId') || ''),
      enabled: false,
    })

    const [widgetEnabled, setWidgetEnabled] = React.useState(
      userProfile?.widgetPreferences?.showSupportWidget ?? true
    )

    const toggleWidget = async () => {
      try {
        await db.updateUserProfile(localStorage.getItem('userId') || '', {
          widgetPreferences: {
            ...userProfile?.widgetPreferences,
            showSupportWidget: !widgetEnabled,
          },
        })
        setWidgetEnabled(!widgetEnabled)
      } catch (error) {
        console.error('Failed to update widget preference:', error)
      }
    }

    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="display-title font-display font-bold text-4xl md:text-5xl lg:text-6xl text-forest mb-4">
              Profile
            </h2>
            <p className="text-forestSoft text-lg leading-relaxed max-w-2xl mx-auto">
              Your member dashboard with the current stock pick, performance tracking, and more.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8">
            <h2 className="font-display font-bold text-forest mb-4">Account Settings</h2>
            
            {/* Support Widget Toggle */}
            <div className="grid grid-cols-1 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-forestDark/20 border forestDark/30">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-gold/10 flex items-center justify-center">
                    <svg className="w-4 h-4 text-gold" viewBox="0 0 24 24">
                      <path d="M21 13.25a.75.75 0 0 0-.75-.75h-5.06a1 1 0 0 1-.5-.26l-2.35-2.28a1 1 0 0 1 0-1.82l2.35-2.28a1 1 0 0 1 .5.26H14.66a.75.75 0 0 0-.73-.56l-2.06-3.03a1 1 0 0 1-.85-.93l-2.36 2.28a1 1 0 0 1-.8.66l-2.36-2.88a1 1 0 0 1-.54-.36H6.5a.75.75 0 0 0-.75.75v.25a.75.75 0 0 0 .75.75h8l-2.23 3.06a1 1 0 0 1-.52.32l-2.59-2.22a1 1 0 0 1-.36-.5H3.08a1 1 0 0 1-.54-.12l-2.32 1.95a1 1 0 0 1-.51.26l-2.36-2.88a1 1 0 0 1-.54-.36H1.6a.75.75 0 0 0-.75.75v.25a.75.75 0 0 0 .75.75h1.18l2.75 3.35a1 1 0 0 1 .35.48l2.38-2.6a1 1 0 0 1 .5-.1l2.37 2.88a1 1 0 0 1 .31.56l2.09 3.03a1 1 0 0 1 0 1.06l-2.09 3.03a1 1 0 0 1-.31.56l2.38 2.6a1 1 0 0 1 .5.1l2.36-2.88a1 1 0 0 1 .31-.56l2.1-3.03a1 1 0 0 1 .5-.26l2.38 2.88a1 1 0 0 1 1 .1zM9 15.75a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm6 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm3-3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-6-3a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-forest">Support Widget</p>
                    <p className="text-forestSmall text-forestSoft/70">
                      {widgetEnabled ? 'Enabled' : 'Disabled'}
                    </p>
                  </div>
                </div>
              </div>
              <button
                className="gold-btn py-2 text-forest text-sm font-medium font-display tracking-wider"
                onClick={toggleWidget}
              >
                {widgetEnabled ? 'Turn Off' : 'Turn On'}
              </button>
            </div>

            {/* Display State Info */}
            {!isAdmin && (
              <div className="p-3 rounded-xl bg-forestDark/20 border forestDark/30">
                <p className="text-forestSmall text-forestSoft/80">
                  {widgetEnabled ? (
                    'The support widget is currently <span className="text-gold">enabled</span>. Click above to disable.'
                  ) : (
                    'The support widget is currently <span className="text-red-400">disabled</span>. Click above to enable. History will be preserved.'
                  )}
                </p>
              </div>
            )}
          </div>

          {/* Profile Information */}
          <div className="mt-8 pt-8 border-t forestDark/10">
            <h2 className="font-display font-bold text-forest mb-4">Profile Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-forestSoft text-sm mb-2">Display Name</label>
                <input
                  type="text"
                  className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest"
                  placeholder="Your display name"
                />
              </div>
              <div>
                <label className="block text-forestSoft text-sm mb-2">Email</label>
                <input
                  type="email"
                  className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest"
                  placeholder="alex@email.com"
                  readOnly
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-forestSoft text-sm mb-2">Country</label>
                <select className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest appearance-none">
                  <option>United States</option>
                  <option>Canada</option>
                  <option>United Kingdom</option>
                </select>
              </div>
              <div>
                <label className="block text-forestSoft text-sm mb-2">Time Zone</label>
                <select className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest appearance-none">
                  <option>UTC-5 (ET)</option>
                  <option>UTC-6 (CT)</option>
                  <option>UTC-8 (PT)</option>
                </select>
              </div>
            </div>

            <div className="pt-6 border-t forestDark/10">
              <p className="text-forestSoft text-sm">
                Membership summary: $299/Year plan, next renewal date to be determined
              </p>
            </div>
          </div>
        </section>
      </main>
    )
  },
})
