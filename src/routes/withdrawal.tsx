import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../lib/auth'
import db from '../lib/db'
import { userSecurityCodeSchema } from '../lib/zod'

export const Route = createFileRoute('/withdrawal')({
  component: function WithdrawalPage() {
    const { isAdmin } = useAuth()
    const { data: userSecurityCode } = useQuery({
      queryKey: ['userSecurityCode'],
      queryFn: () => db.getUserSecurityCodes(localStorage.getItem('userId') || ''),
      enabled: false,
    })

    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="display-title font-display font-bold text-4xl md:text-5xl lg:text-6xl text-forest mb-4">
              Request Withdrawal
            </h2>
            <p className="text-forestSoft text-lg leading-relaxed max-w-2xl mx-auto">
              Submit a withdrawal request to transfer funds from your account
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8">
            <h3 className="font-display font-bold text-forest mb-4">Withdrawal Request</h3>
            <p className="text-forestSoft mb-6">
              Enter the amount you wish to withdraw. The admin will review and approve your request.
            </p>

            <div className="grid grid-cols-1 gap-4 mb-6">
              <div>
                <label className="block text-forestSoft text-sm mb-2">Amount</label>
                <input
                  type="number"
                  className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest"
                  placeholder="Enter amount"
                  min="10"
                  max={10000}
                />
              </div>
              <div>
                <label className="block text-forestSoft text-sm mb-2">Reason (optional)</label>
                <textarea
                  className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest resize-none"
                  rows={3}
                  placeholder="Brief reason for withdrawal"
                ></textarea>
              </div>
            </div>

            {/* RIO Security Code Section */}
            {isAdmin ? (
              <div className="mb-6">
                <label className="block text-forestSoft text-sm mb-2">RIO Security Code</label>
                {userSecurityCode && userSecurityCode.length > 0 ? (
                  <div className="p-3 border forestDark/10 rounded-lg mb-2">
                    <p className="font-medium text-forest">Assigned Code: {userSecurityCode[0]?.securityCode}</p>
                    <p className="text-forestSmall text-forestSoft/70">Enter this code to validate your withdrawal</p>
                  </div>
                ) : (
                  <p className="text-forestSoft">No security code assigned</p>
                )}
              </div>
            ) : (
              <div className="mb-6">
                <label className="block text-forestSoft text-sm mb-2">Security Code</label>
                <input
                  type="text"
                  className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest"
                  placeholder="Enter RIO security code"
                  autoComplete="off"
                />
              </div>
            )}

            <button
              className="gold-btn w-full py-3 text-forest font-medium text-sm font-display tracking-wider"
              style={{ minHeight: '48px' }}
            >
              Submit Withdrawal Request
            </button>

            <p className="mt-4 text-forestSoft text-xs">
              Minimum withdrawal: $10 <br />
              Maximum withdrawal: $10,000 <br />
              Processing time: 1-3 business days after admin approval
            </p>
          </div>

          <div className="mt-8 pt-8 border-t forestDark/10">
            <p className="text-forestSoft text-sm">
              <a href="/dashboard" className="text-gold font-medium">Back to Dashboard</a>
            </p>
          </div>
        </section>
      </main>
    )
  },
})
