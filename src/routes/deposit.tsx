import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import db from '../lib/db'

export const Route = createFileRoute('/deposit')({
  component: function DepositPage() {
    const { data: balance } = useQuery({
      queryKey: ['userBalance', 'currentUser'],
      queryFn: () => db.getUserBalance('currentUser'),
      enabled: false,
    })

    // Get the deposit address from the most recent approved deposit or admin-published address
    const { data: depositTx } = useQuery({
      queryKey: ['deposits', 'pending'],
      queryFn: () => db.getDepositTransactions({ status: 'pending' }),
      enabled: false,
    })

    // Display address from the most recent approved deposit
    const { data: approvedDeposits } = useQuery({
      queryKey: ['deposits', 'approved'],
      queryFn: () => db.getDepositTransactions({ status: 'approved' }),
      enabled: false,
    })

    let depositAddress = '0x1234567890abcdef1234567890abcdef12345678'
    let lastDepositAmount = 0
    let lastDepositDate = 'Never'

    if (approvedDeposits && approvedDeposits.length > 0) {
      const latest = approvedDeposits[approvedDeposits.length - 1]
      depositAddress = latest.address || depositAddress
      lastDepositAmount = latest.amount || 0
      lastDepositDate = new Date(latest.createdAt).toLocaleDateString()
    }

    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="display-title font-display font-bold text-4xl md:text-5xl lg:text-6xl text-forest mb-4">
              Deposit Funds
            </h2>
            <p className="text-forestSoft text-lg leading-relaxed max-w-2xl mx-auto">
              Send funds to the address below to credit your account
            </p>
          </div>

          {/* Summary Box */}
          {balance && balance.currentBalance > 0 && (
            <div className="glass-card rounded-2xl p-6 mb-8 border gold/20">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-forest">Current Balance</span>
                <span className="text-2xl font-display font-bold text-gold">${balance.currentBalance}</span>
              </div>
              <p className="text-forestSoft text-sm">
                Pending Deposits: {balance.pendingDeposits}
              </p>
            </div>
          )}

          {/* Deposit Address Card */}
          <div className="glass-card rounded-2xl p-8 mb-8">
            <h3 className="font-display font-bold text-forest mb-4">Deposit Address</h3>
            <p className="text-forestSoft mb-4">
              Copy this address to send funds from your wallet
            </p>

            <div className="relative">
              <input
                type="text"
                readOnly
                className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest focus:outline-none focus:border-gold"
                value={depositAddress}
                onFocus={() => {
                  // Select the address on focus
                  ;(event.target as HTMLInputElement).select()
                }}
              />
              <button
                onClick={() => {
                  // Copy to clipboard
                  navigator.clipboard.writeText(depositAddress).then(() => {
                    // Show feedback
                    ;(event.target as HTMLButtonElement).textContent = 'Copied!'
                    setTimeout(() => {
                      ;(event.target as HTMLButtonElement).textContent = 'Copy Address'
                    }, 2000)
                  })
                }}
                className="gold-btn absolute right-2 top-1/2 -translate-y-1/2 py-1 px-3 text-xs font-medium"
                style={{ background: 'rgba(255,215,0,0.2)', border: '1px solid gold' }}
              >
                Copy Address
              </button>
            </div>

            <div className="mt-4 pt-4 border-t forestDark/10">
              <p className="text-forestSoft text-xs">
                <span className="font-medium">Last deposit:</span> ${lastDepositAmount} on {lastDepositDate}
              </p>
              <p className="text-forestSoft text-xs">
                <span className="font-medium">Minimum deposit:</span> $10
              </p>
            </div>
          </div>

          {/* Deposit Instructions */}
          <div className="glass-card rounded-2xl p-8">
            <h3 className="font-display font-bold text-forest mb-4">How to Deposit</h3>
            <ol className="list-decimal list-inside space-y-3 text-forestSoft">
              <li>
                Copy the deposit address above
              </li>
              <li>
                Send your desired amount from your wallet
              </li>
              <li>
                Wait for admin approval (typically within 24 hours)
              </li>
              <li>
                Once approved, your balance will be updated automatically
              </li>
            </ol>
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