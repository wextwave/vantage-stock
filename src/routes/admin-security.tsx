import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../lib/auth'
import db from '../lib/db'

export const Route = createFileRoute('/admin-security')({
  component: function AdminSecurityPage() {
    const { isAdmin } = useAuth()

    if (!isAdmin) {
      return (
        <main className="relative z-10 py-24">
          <section className="max-w-7xl mx-auto px-6">
            <div className="text-center py-20">
              <h2 className="text-3xl font-bold text-red-500 mb-4">Access Denied</h2>
              <p className="text-forestSoft text-lg">You do not have permission to access the security management panel.</p>
              <button className="gold-btn mt-6 px-6 py-2" onClick={() => window.location.href = '/dashboard'}>Go to Dashboard</button>
            </div>
          </section>
        </main>
      )
    }

    const { data: userCodes } = useQuery({
      queryKey: ['userSecurityCodes'],
      queryFn: () => db.getUserSecurityCodes(''),
      enabled: false,
    })

    const { data: apyConfigs } = useQuery({
      queryKey: ['apyConfigs'],
      queryFn: () => db.getAPYConfigurations(),
      enabled: false,
    })

    const handleAssignCode = async (userId: string, code: string) => {
      try {
        await db.createUserSecurityCode({
          userId,
          securityCode: code,
          isActive: true,
        })
        window.location.reload()
      } catch (error) {
        console.error('Failed to assign security code:', error)
      }
    }

    const handleRevokeCode = async (codeId: string) => {
      try {
        await db.updateUserSecurityCode(codeId, { isActive: false })
        window.location.reload()
      } catch (error) {
        console.error('Failed to revoke security code:', error)
      }
    }

    return (
      <main className="relative z-10 py-24">
        <section className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="display-title font-display font-bold text-4xl md:text-5xl lg:text-6xl text-forest mb-4">
              RIO Security Code Management
            </h2>
            <p className="text-forestSoft text-lg leading-relaxed max-w-2xl mx-auto">
              Assign and manage RIO security codes for user withdrawal validation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Assign Code Form */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-bold text-forest mb-4">Assign Security Code</h3>
              <p className="text-forestSoft mb-4">Assign a unique RIO security code to a user profile for withdrawal validation</p>
              
              <div className="grid grid-cols-1 gap-3 mb-4">
                <input
                  type="text"
                  ref="codeInput"
                  className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest"
                  placeholder="Enter security code"
                  defaultValue=""
                />
                <select className="w-full rounded-xl border forestDark/20 px-4 py-2 bg-white dark:bg-gray-800 text-forest appearance-none">
                  <option>Select user...</option>
                  {/* Users would be populated here */}
                </select>
              </div>

              <button
                className="gold-btn w-full py-3 text-forest font-medium text-sm font-display tracking-wider"
                onClick={() => {
                  const code = (document.querySelector('input[type="text"]') as HTMLInputElement).value
                  if (code) {
                    // Would need userId from context
                    alert('Security code assignment feature would assign code to selected user')
                  }
                }}
              >
                Assign Code
              </button>
            </div>

            {/* Assigned Codes List */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="font-display font-bold text-forest mb-4">Assigned Codes</h3>
              {userCodes && userCodes.length > 0 ? (
                <div className="space-y-3">
                  {userCodes.map((code) => (
                    <div key={code.id} className="p-3 border forestDark/10 rounded-lg">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium text-forest">User: {code.userId.substring(0, 8)}...</span>
                        <span className={code.isActive ? 'text-green-400' : 'text-red-400'}>
                          {code.isActive ? 'Active' : 'Revoked'}
                        </span>
                      </div>
                      <p className="text-forestSmall text-forestSoft/80">{code.securityCode}</p>
                      <button
                        className="gold-outline-btn text-xs px-2 py-1 rounded"
                        onClick={() => handleRevokeCode(code.id)}
                      >
                        Revoke
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-forestSoft">No security codes assigned yet</p>
              )}
            </div>
          </div>

          {/* APY Configuration Section */}
          <div className="glass-card rounded-2xl p-8">
            <h3 className="font-display font-bold text-forest mb-4">APY Configuration</h3>
            <p className="text-forestSoft mb-4">Configure APY rates for stock assets</p>
            
            {apyConfigs && apyConfigs.length > 0 ? (
              <div className="space-y-3">
                {apyConfigs.map((config) => (
                  <div key={config.id} className="p-3 border forestDark/10 rounded-lg">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-forest">{config.ticker}</span>
                      <span className="text-green-400">{config.apyRate}%</span>
                    </div>
                    <input
                      type="number"
                      className="w-full rounded border forestDark/20 px-2 py-1"
                      min="0.1"
                      max="50"
                      step="0.1"
                      defaultValue={config.apyRate.toString()}
                    />{' '}
                    <span className="text-forestSmall text-xs">%</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-forestSoft">No APY configurations yet</p>
            )}
          </div>
        </section>
      </main>
    )
  },
})
