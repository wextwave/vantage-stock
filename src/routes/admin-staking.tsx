import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../lib/auth'
import db from '../lib/db'

export const Route = createFileRoute('/admin-staking')({
  component: function AdminStakingPage() {
    const { isAdmin } = useAuth()

    if (!isAdmin) {
      return (
        <main className="relative z-10 py-24">
          <section className="max-w-7xl mx-auto px-6">
            <div className="text-center py-20">
              <h2 className="text-3xl font-bold text-red-500 mb-4">Access Denied</h2>
              <p className="text-forestSoft text-lg">You do not have permission to access the admin staking panel.</p>
              <button className="gold-btn mt-6 px-6 py-2" onClick={() => window.location.href = '/dashboard'}>Go to Dashboard</button>
            </div>
          </section>
        </main>
      )
    }

    const { data: pendingRequests } = useQuery({
      queryKey: ['stakingRequestsPending'],
      queryFn: () => db.getStakingRequests({ status: 'pending' }),
      enabled: false,
    })

    const { data: activeRequests } = useQuery({
      queryKey: ['stakingRequestsActive'],
      queryFn: () => db.getStakingRequests({ status: 'approved' }),
      enabled: false,
    })

    const { data: rejectedRequests } = useQuery({
      queryKey: ['stakingRequestsRejected'],
      queryFn: () => db.getStakingRequests({ status: 'rejected' }),
      enabled: false,
    })

    const handleApprove = async (requestId: string) => {
      try {
        await db.updateStakingRequest(requestId, { status: 'approved', approvedAt: new Date(), adminId: localStorage.getItem('userId') })
        window.location.reload()
      } catch (error) {
        console.error('Failed to approve staking request:', error)
      }
    }

    const handleReject = async (requestId: string) => {
      try {
        await db.updateStakingRequest(requestId, { status: 'rejected', rejectedAt: new Date(), adminId: localStorage.getItem('userId') })
        window.location.reload()
      } catch (error) {
        console.error('Failed to reject staking request:', error)
      }
    }

    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="display-title font-display font-bold text-4xl md:text-5xl lg:text-6xl text-forest mb-4">Staking Management</h2>
            <p className="text-forestSoft text-lg leading-relaxed max-w-2xl mx-auto">Manage active and pending staking requests</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-bold text-forest mb-4">Pending Staking Requests</h3>
              {pendingRequests && pendingRequests.length > 0 ? (
                <div className="space-y-4">
                  {pendingRequests.map((request) => (
                    <div key={request.id} className="p-4 border forestDark/10 rounded-xl">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-forest">{request.amount} staked by {request.userId.substring(0, 8)}...</p>
                          <p className="text-forestSoft text-sm">Requested: {request.createdAt.toLocaleDateString()}</p>
                        </div>
                        <div className="flex gap-2">
                          <button className="gold-btn text-xs px-3 py-1 rounded" onClick={() => handleApprove(request.id)}>Approve</button>
                          <button className="gold-outline-btn text-xs px-3 py-1 rounded" onClick={() => handleReject(request.id)}>Reject</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-forestSoft">No pending staking requests</p>
              )}
            </div>

            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-bold text-forest mb-4">Active Staking Requests</h3>
              {activeRequests && activeRequests.length > 0 ? (
                <div className="space-y-4">
                  {activeRequests.map((request) => (
                    <div key={request.id} className="p-4 border forestDark/10 rounded-xl">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-forest">{request.amount} staked - Earnings: Pending</p>
                          <p className="text-forestSoft text-sm">Approved: {request.approvedAt ? new Date(request.approvedAt).toLocaleDateString() : 'N/A'}</p>
                        </div>
                        <div className="text-red-500">
                          <p className="font-medium">Rejected</p>
                          <p className="text-forestSoft text-xs">Rejected: {request.rejectedAt ? new Date(request.rejectedAt).toLocaleDateString() : 'N/A'}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-forestSoft">No active staking requests</p>
              )}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-8">
            <h3 className="font-display font-bold text-forest mb-4">Rejected Staking Requests</h3>
            {rejectedRequests && rejectedRequests.length > 0 ? (
              <div className="space-y-4">
                {rejectedRequests.map((request) => (
                  <div key={request.id} className="p-4 border forestDark/10 rounded-xl text-red-500">
                    <p className="font-medium text-forest">{request.amount} staked - Rejected by admin</p>
                    <p className="text-forestSoft text-xs">Rejected: {request.rejectedAt ? new Date(request.rejectedAt).toLocaleDateString() : 'N/A'}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-forestSoft">No rejected staking requests</p>
            )}
          </div>
        </section>
      </main>
    )
  },
})
