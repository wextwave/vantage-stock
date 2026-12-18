import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/profile')({
  component: function ProfilePage() {
    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="glass-card rounded-2xl p-8">
            <h2 className="font-display font-bold text-forest mb-4">Profile</h2>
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
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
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

            <div>
                <label className="block text-forestSoft text-sm mb-2">Experience Level</label>
                <select className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest appearance-none">
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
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