import type { StockPick, PriceSnapshot, UserProfile } from './zod'

// In-memory database (replace with real DB in production)
let stockPicks: StockPick[] = []
let priceSnapshots: PriceSnapshot[] = []
let userProfiles: UserProfile[] = []
let pendingTransactions: { deposits: any[], withdrawals: any[] } = { deposits: [], withdrawals: [] }

// Deposit and Withdrawal Transaction Interfaces
export interface DepositTransaction {
  id: string
  userId: string
  amount: number
  address: string
  txHash?: string
  status: 'pending' | 'approved' | 'rejected'
  createdAt: Date
  approvedAt?: Date
}

export interface WithdrawalTransaction {
  id: string
  userId: string
  amount: number
  status: 'pending' | 'approved' | 'rejected'
  requestedAt: Date
  approvedAt?: Date
  completedAt?: Date
}

export interface UserBalance {
  userId: string
  currentBalance: number
  pendingDeposits: number
  pendingWithdrawals: number
}

// Stock Picks
export async function getStockPicks(filters?: { status?: string; month?: string }) {
  let results = [...stockPicks]
  if (filters?.status) results = results.filter(p => p.status === filters.status)
  if (filters?.month) results = results.filter(p => p.month === filters.month)
  return results
}

export async function getStockPick(id: string): Promise<StockPick | undefined> {
  return stockPicks.find(p => p.id === id)
}

export async function createStockPick(data: Omit<StockPick, 'id' | 'publishedAt' | 'status'>): Promise<StockPick> {
  const id = crypto.randomUUID()
  const publishedAt = data.publishedAt || new Date()
  const status = data.status || 'draft'
  
  const newPick: StockPick = { id, ...data, publishedAt, status }
  stockPicks.push(newPick)
  return newPick
}

export async function updateStockPick(id: string, data: Partial<StockPick>): Promise<StockPick> {
  const index = stockPicks.findIndex(p => p.id === id)
  if (index === -1) throw new Error('Stock pick not found')
  
  stockPicks[index] = { ...stockPicks[index], ...data }
  return stockPicks[index]
}

export async function deleteStockPick(id: string): Promise<void> {
  const index = stockPicks.findIndex(p => p.id === id)
  if (index === -1) throw new Error('Stock pick not found')
  stockPicks.splice(index, 1)
}

// Price Snapshots
export async function getPriceSnapshots(filters?: { ticker?: string }): Promise<PriceSnapshot[]> {
  let results = [...priceSnapshots]
  if (filters?.ticker) results = results.filter(s => s.ticker === filters.ticker)
  return results
}

export async function createPriceSnapshot(data: Omit<PriceSnapshot, 'id' | 'snapshotDate'>): Promise<PriceSnapshot> {
  const id = crypto.randomUUID()
  const newSnapshot: PriceSnapshot = { id, ...data, snapshotDate: new Date() }
  priceSnapshots.push(newSnapshot)
  return newSnapshot
}

export async function updatePriceSnapshot(id: string, data: Partial<PriceSnapshot>): Promise<PriceSnapshot> {
  const index = priceSnapshots.findIndex(s => s.id === id)
  if (index === -1) throw new Error('Price snapshot not found')
  
  priceSnapshots[index] = { ...priceSnapshots[index], ...data }
  return priceSnapshots[index]
}

export async function deletePriceSnapshot(id: string): Promise<void> {
  const index = priceSnapshots.findIndex(s => s.id === id)
  if (index === -1) throw new Error('Price snapshot not found')
  priceSnapshots.splice(index, 1)
}

// User Profiles
export async function getUserProfiles(): Promise<UserProfile[]> {
  return [...userProfiles]
}

export async function getUserProfile(id: string): Promise<UserProfile | undefined> {
  return userProfiles.find(p => p.id === id)
}

export async function createUserProfile(data: Omit<UserProfile, 'id'>): Promise<UserProfile> {
  const id = crypto.randomUUID()
  const newProfile: UserProfile = { id, ...data }
  userProfiles.push(newProfile)
  return newProfile
}

export async function updateUserProfile(id: string, data: Partial<UserProfile>): Promise<UserProfile> {
  const index = userProfiles.findIndex(p => p.id === id)
  if (index === -1) throw new Error('User profile not found')
  
  userProfiles[index] = { ...userProfiles[index], ...data }
  return userProfiles[index]
}

export async function deleteUserProfile(id: string): Promise<void> {
  const index = userProfiles.findIndex(p => p.id === id)
  if (index === -1) throw new Error('User profile not found')
  userProfiles.splice(index, 1)
}

export async function initTransactions() {
  if (pendingTransactions.deposits.length === 0) {
    pendingTransactions.deposits = []
  }
  if (pendingTransactions.withdrawals.length === 0) {
    pendingTransactions.withdrawals = []
//
// ===== NEW: Staking Database Functions =====
let stakingRequests: StakingRequest[] = []
let stakeEarnings: StakeEarnings[] = []
let userSecurityCodes: UserSecurityCode[] = []
let apyConfigurations: APYConfiguration[] = []
let messageBroadcasts: MessageBroadcast[] = []
let userMessages: UserMessage[] = []

export async function getStakingRequests(filters?: { status?: string; userId?: string }) {
  let results = [...stakingRequests]
  if (filters?.status) results = results.filter(r => r.status === filters.status)
  if (filters?.userId) results = results.filter(r => r.userId === filters.userId)
  return results
}

export async function createStakingRequest(data: Omit<StakingRequest, 'id' | 'createdAt'>): Promise<StakingRequest> {
  const id = crypto.randomUUID()
  const newRequest: StakingRequest = { id, ...data, createdAt: new Date() }
  stakingRequests.push(newRequest)
  return newRequest
}

export async function updateStakingRequest(id: string, data: Partial<StakingRequest>): Promise<StakingRequest> {
  const index = stakingRequests.findIndex(r => r.id === id)
  if (index === -1) throw new Error('Staking request not found')
  stakingRequests[index] = { ...stakingRequests[index], ...data }
  return stakingRequests[index]
}

export async function getStakeEarnings(filters?: { userId?: string; stakeId?: string }) {
  let results = [...stakeEarnings]
  if (filters?.userId) results = results.filter(r => r.userId === filters.userId)
  if (filters?.stakeId) results = results.filter(r => r.stakeId === filters.stakeId)
  return results
}

export async function createStakeEarnings(data: Omit<StakeEarnings, 'id' | 'createdAt'>): Promise<StakeEarnings> {
  const id = crypto.randomUUID()
  const newEarnings: StakeEarnings = { id, ...data, createdAt: new Date() }
  stakeEarnings.push(newEarnings)
  return newEarnings
}

export async function getUserSecurityCodes(userId: string) {
  return userSecurityCodes.filter(c => c.userId === userId)
}

export async function createUserSecurityCode(data: Omit<UserSecurityCode, 'id'>): Promise<UserSecurityCode> {
  const id = crypto.randomUUID()
  const newCode: UserSecurityCode = { id, ...data, createdAt: new Date() }
  userSecurityCodes.push(newCode)
  return newCode
}

export async function updateUserSecurityCode(id: string, data: Partial<UserSecurityCode>): Promise<UserSecurityCode | undefined> {
  const index = userSecurityCodes.findIndex(c => c.id === id)
  if (index === -1) return undefined
  userSecurityCodes[index] = { ...userSecurityCodes[index], ...data }
  return userSecurityCodes[index]
}

export async function getAPYConfigurations(ticker?: string) {
  let results = [...apyConfigurations]
  if (ticker) results = results.filter(c => c.ticker === ticker)
  return results
}

export async function createAPYConfiguration(data: Omit<APYConfiguration, 'id'>): Promise<APYConfiguration> {
  const id = crypto.randomUUID()
  const newConfig: APYConfiguration = { id, ...data }
  apyConfigurations.push(newConfig)
  return newConfig
}

export async function updateAPYConfiguration(id: string, data: Partial<APYConfiguration>): Promise<APYConfiguration | undefined> {
  const index = apyConfigurations.findIndex(c => c.id === id)
  if (index === -1) return undefined
  apyConfigurations[index] = { ...apyConfigurations[index], ...data }
  return apyConfigurations[index]
}

export async function getMessageBroadcasts(activeOnly?: boolean) {
  let results = [...messageBroadcasts]
  if (activeOnly) results = results.filter(b => b.isActive)
  return results
}

export async function createMessageBroadcast(data: Omit<MessageBroadcast, 'id' | 'createdAt'>): Promise<MessageBroadcast> {
  const id = crypto.randomUUID()
  const newBroadcast: MessageBroadcast = { id, ...data, createdAt: new Date() }
  messageBroadcasts.push(newBroadcast)
  return newBroadcast
}

export async function updateMessageBroadcast(id: string, data: Partial<MessageBroadcast>): Promise<MessageBroadcast | undefined> {
  const index = messageBroadcasts.findIndex(b => b.id === id)
  if (index === -1) return undefined
  messageBroadcasts[index] = { ...messageBroadcasts[index], ...data }
  return messageBroadcasts[index]
}

export async function getUserMessages(userId: string) {
  return userMessages.filter(m => m.userId === userId)
}

export async function createUserMessage(data: Omit<UserMessage, 'id' | 'createdAt'>): Promise<UserMessage> {
  const id = crypto.randomUUID()
  const newMessage: UserMessage = { id, ...data, createdAt: new Date() }
  userMessages.push(newMessage)
  return newMessage
}
  }
}

// Get user balance including pending transactions
export async function getUserBalance(userId: string): Promise<UserBalance> {
  const user = await getUserProfile(userId)
  if (!user) {
    return { userId, currentBalance: 0, pendingDeposits: 0, pendingWithdrawals: 0 }
  }

  // Calculate current balance from completed transactions
  let currentBalance = user.initialBalance || 0

  // Get completed deposits (approved) for this user
  const completedDeposits = await getDepositTransactions({
    status: 'approved',
    userId,
  })
  const totalCompletedDeposits = completedDeposits.reduce((sum, t) => sum + t.amount, 0)

  // Get completed withdrawals (approved and completed) for this user
  const completedWithdrawals = await getWithdrawalTransactions({
    status: 'approved',
    userId,
  })
  const totalCompletedWithdrawals = completedWithdrawals.reduce((sum, t) => sum + t.amount, 0)

  currentBalance += totalCompletedDeposits - totalCompletedWithdrawals

  // Get pending deposits for user
  const pendingDeposits = await getDepositTransactions({
    status: 'pending',
    userId,
  })
  const pendingDepositsAmount = pendingDeposits.reduce((sum, t) => sum + t.amount, 0)

  // Get pending withdrawals for user
  const pendingWithdrawals = await getWithdrawalTransactions({
    status: 'pending',
    userId,
  })
  const pendingWithdrawalsAmount = pendingWithdrawals.reduce((sum, t) => sum + t.amount, 0)

  return {
    userId,
    currentBalance,
    pendingDeposits: pendingDepositsAmount,
    pendingWithdrawals: pendingWithdrawalsAmount,
  }
}

// Get user balance including pending transactions
export async function notifyDepositStatusChange(
  depositId: string,
  newStatus: 'approved' | 'rejected',
  userId: string
) {
  const userEmail = await getUserEmail(userId)
  if (!userEmail) {
    console.warn(`No email found for user ${userId}`)
    return
  }

  const { data: deposits } = await import('./server-functions').then(
    (mod) => mod.getDepositTransactions({ id: depositId })
  )
  const deposit = deposits.find((d: any) => d.id === depositId)
  const amount = deposit?.amount ?? 0

  await sendDepositNotification({
    type: newStatus === 'approved' ? NotificationType.DepositApproved : NotificationType.DepositRejected,
    userEmail,
    userName: 'Vantage Member',
    amount,
    status: newStatus,
    transactionId: depositId,
    timestamp: new Date(),
  })
}

export async function notifyWithdrawalStatusChange(
  withdrawalId: string,
  newStatus: 'approved' | 'rejected',
  userId: string
) {
  const userEmail = await getUserEmail(userId)
  if (!userEmail) {
    console.warn(`No email found for user ${userId}`)
    return
  }

  const { data: withdrawals } = await import('./server-functions').then(
    (mod) => mod.getWithdrawalTransactions({ id: withdrawalId })
  )
  const withdrawal = withdrawals.find((w: any) => w.id === withdrawalId)
  const amount = withdrawal?.amount ?? 0

  await sendWithdrawalNotification({
    type: newStatus === 'approved' ? NotificationType.WithdrawalApproved : NotificationType.WithdrawalRejected,
    userEmail,
    userName: 'Vantage Member',
    amount,
    status: newStatus,
    transactionId: withdrawalId,
    timestamp: new Date(),
  })
}

// Adjust user balance - admin function
export async function adjustUserBalance(userId: string, amount: number, type: 'credit' | 'debit'): Promise<UserBalance> {
  const user = await getUserProfile(userId)
  if (!user) {
    throw new Error('User not found')
  }

  // Initialize balance if not set
  let currentBalance = user.initialBalance ?? 0

  // Apply the adjustment
  if (type === 'credit') {
    currentBalance += amount
  } else if (type === 'debit') {
    if (currentBalance < amount) {
      throw new Error('Insufficient balance')
    }
    currentBalance -= amount
  }

  // Update the user profile with new balance
  await updateUserProfile(userId, { initialBalance: currentBalance })

  // Return the updated balance
  const pendingDeposits = (await getDepositTransactions({ status: 'pending', userId })).reduce(
    (sum: number, t: any) => sum + t.amount,
    0
  )

  const pendingWithdrawals = (await getWithdrawalTransactions({ status: 'pending', userId })).reduce(
    (sum: number, t: any) => sum + t.amount,
    0
  )

  return {
    userId,
    currentBalance,
    pendingDeposits,
    pendingWithdrawals,
  }
}

// Deposit Transactions
export async function getDepositTransactions(filters?: { status?: string; userId?: string }) {
  let results = [...pendingTransactions.deposits]
  if (filters?.status) results = results.filter(t => t.status === filters.status)
  if (filters?.userId) results = results.filter(t => t.userId === filters.userId)
  return results
}

export async function createDepositTransaction(data: Omit<DepositTransaction, 'id' | 'createdAt'>): Promise<DepositTransaction> {
  const id = crypto.randomUUID()
  const newTransaction: DepositTransaction = { id, ...data, createdAt: new Date() }
  pendingTransactions.deposits.push(newTransaction)
  return newTransaction
}

export async function updateDepositTransaction(id: string, status: 'approved' | 'rejected'): Promise<DepositTransaction> {
  const index = pendingTransactions.deposits.findIndex(t => t.id === id)
  if (index === -1) throw new Error('Deposit transaction not found')

  pendingTransactions.deposits[index].status = status
  if (status === 'approved') {
    pendingTransactions.deposits[index].approvedAt = new Date()
  }
  return pendingTransactions.deposits[index]
}

// Withdrawal Transactions
export async function getWithdrawalTransactions(filters?: { status?: string; userId?: string }) {
  let results = [...pendingTransactions.withdrawals]
  if (filters?.status) results = results.filter(t => t.status === filters.status)
  if (filters?.userId) results = results.filter(t => t.userId === filters.userId)
  return results
}

export async function createWithdrawalTransaction(data: Omit<WithdrawalTransaction, 'id' | 'requestedAt'>): Promise<WithdrawalTransaction> {
  const id = crypto.randomUUID()
  const newTransaction: WithdrawalTransaction = { id, ...data, requestedAt: new Date() }
  pendingTransactions.withdrawals.push(newTransaction)
  return newTransaction
}

export async function updateWithdrawalTransaction(id: string, status: 'approved' | 'rejected'): Promise<WithdrawalTransaction> {
  const index = pendingTransactions.withdrawals.findIndex(t => t.id === id)
  if (index === -1) throw new Error('Withdrawal transaction not found')

  pendingTransactions.withdrawals[index].status = status
  if (status === 'approved') {
    pendingTransactions.withdrawals[index].approvedAt = new Date()
    pendingTransactions.withdrawals[index].completedAt = new Date()
  } else if (status === 'rejected') {
    pendingTransactions.withdrawals[index].approvedAt = new Date()
  }
  return pendingTransactions.withdrawals[index]
}