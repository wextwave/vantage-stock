import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/notifications')({
  component: function NotificationsPage() {
    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="glass-card rounded-2xl p-8">
            <h2 className="font-display font-bold text-forest mb-3">Notifications</h2>
            <div className="space-y-4 text-forestSoft">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-bg forest flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 7l5 10 10-5H2z"/></svg>
                </div>
                <div>
                  <p className="font-medium">New stock pick available</p>
                  <p className="text-xs">23 hours ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-bg amberWarning flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6zM4.98 4.98l.01.01L12 12l10.01-10.01.01.01L12 12l-10.01 10.01-.01-.01L12 12l-10.01-10.01zM12 4.98l-1.73 1.73L5.05 5.05 4.98 4.98 12 12z"/></svg>
                </div>
                <div>
                  <p className="font-medium">Price alert triggered</p>
                  <p className="text-xs">Yesterday</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-bg green-500 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 12 12 12 2 7.477 2 12s4.477 10 10 10zM12 8a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/></svg>
                </div>
                <div>
                  <p className="font-medium">Monthly digest sent</p>
                  <p className="text-xs">2 days ago</p>
                </div>
              </div>
            </div>
            <div className="mt-4 text-right">
              <button className="text-forestSoft text-sm hover:underline">View all →</button>
            </div>
          </div>
          <div className="pt-6 border-t forestDark/10">
            <div className="flex items-center justify-between text-forestSoft">
              <span>Last updated: just now</span>
              <span className="text-green-400">Market: <span id="market-status">Closed</span></span>
            </div>
          </div>
        </section>
      </main>
    )
  },
})