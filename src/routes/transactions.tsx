import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/transactions')({
  component: function TransactionsPage() {
    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="display-title font-display font-bold text-4xl md:text-5xl lg:text-6xl text-forest mb-4">
              Transaction History
            </h2>
            <p className="text-forestSoft text-lg leading-relaxed max-w-2xl mx-auto">
              View your past deposit and withdrawal requests
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8">
            <h3 className="font-display font-bold text-forest mb-4">No transactions yet</h3>
            <p className="text-forestSoft text-center py-8">
              Start by making a deposit or withdrawal request
            </p>
          </div>
        </section>
      </main>
    )
  },
})