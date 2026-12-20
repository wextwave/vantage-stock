import { db } from './db'
import { stockPickSchema, priceSnapshotSchema, userProfileSchema, type StockPick, type PriceSnapshot, type UserProfile } from './zod'

// Stock Picks
export type { StockPick }
export type { PriceSnapshot }
export type { UserProfile }
export type { DepositTransaction, WithdrawalTransaction, UserBalance } from './db'

// Mock database - in production this would be a real database
const stockPicks: StockPick[] = []
const priceSnapshots: PriceSnapshot[] = []
const userProfiles: UserProfile[] = []

// Stock Picks management
export async function getStockPicks(filters?: { status?: string; month?: string }) {
  let results = [...stockPicks]
  if (filters?.status) results = results.filter(p => p.status === filters.status)
  if (filters?.month) results = results.filter(p => p.month === filters.month)
  return results
}

export async function getStockPick(id: string) {
  return stockPicks.find(p => p.id === id)
}

export async function createStockPick(data: z.infer<typeof stockPickSchema>) {
  const validated = stockPickSchema.safeParse(data)
  if (!validated.success) throw new Error('Invalid stock pick data')
  
  const newPick: StockPick = {
    id: crypto.randomUUID(),
    ...validated.data,
    publishedAt: validated.data.publishedAt || new Date(),
    status: validated.data.status || 'draft',
  }
  stockPicks.push(newPick)
  return newPick
}

export async function updateStockPick(id: string, data: Partial<z.infer<typeof stockPickSchema>>) {
  const index = stockPicks.findIndex(p => p.id === id)
  if (index === -1) throw new Error('Stock pick not found')
  
  const validated = stockPickSchema.safeParse(data)
  if (!validated.success) throw new Error('Invalid stock pick data')
  
  stockPicks[index] = { ...stockPicks[index], ...validated.data }
  return stockPicks[index]
}

export async function deleteStockPick(id: string) {
  const index = stockPicks.findIndex(p => p.id === id)
  if (index === -1) throw new Error('Stock pick not found')
  stockPicks.splice(index, 1)
}

// Price Snapshots management
export async function getPriceSnapshots(ticker?: string) {
  let results = [...priceSnapshots]
  if (ticker) results = results.filter(s => s.ticker === ticker)
  return results
}

export async function createPriceSnapshot(data: z.infer<typeof priceSnapshotSchema>) {
  const validated = priceSnapshotSchema.safeParse(data)
  if (!validated.success) throw new Error('Invalid price snapshot data')
  
  const newSnapshot: PriceSnapshot = {
    id: crypto.randomUUID(),
    ...validated.data,
    snapshotDate: new Date(),
  }
  priceSnapshots.push(newSnapshot)
  return newSnapshot
}

export async function updatePriceSnapshot(id: string, data: Partial<z.infer<typeof priceSnapshotSchema>>) {
  const index = priceSnapshots.findIndex(s => s.id === id)
  if (index === -1) throw new Error('Price snapshot not found')
  
  const validated = priceSnapshotSchema.safeParse(data)
  if (!validated.success) throw new Error('Invalid price snapshot data')
  
  priceSnapshots[index] = { ...priceSnapshots[index], ...validated.data }
  return priceSnapshots[index]
}

export async function deletePriceSnapshot(id: string) {
  const index = priceSnapshots.findIndex(s => s.id === id)
  if (index === -1) throw new Error('Price snapshot not found')
  priceSnapshots.splice(index, 1)
}

// User Profiles management
export async function getUserProfiles() {
  return [...userProfiles]
}

export async function getUserProfile(id: string) {
  return userProfiles.find(p => p.id === id)
}

export async function createUserProfile(data: z.infer<typeof userProfileSchema>) {
  const validated = userProfileSchema.safeParse(data)
  if (!validated.success) throw new Error('Invalid user profile data')
  
  const newProfile: UserProfile = {
    id: crypto.randomUUID(),
    ...validated.data,
  }
  userProfiles.push(newProfile)
  return newProfile
}

export async function updateUserProfile(id: string, data: Partial<z.infer<typeof userProfileSchema>>) {
  const index = userProfiles.findIndex(p => p.id === id)
  if (index === -1) throw new Error('User profile not found')
  
  const validated = userProfileSchema.safeParse({ ...userProfiles[index], ...data })
  if (!validated.success) throw new Error('Invalid user profile data')
  
  userProfiles[index] = { ...userProfiles[index], ...validated.data }
  return userProfiles[index]
}

export async function deleteUserProfile(id: string) {
  const index = userProfiles.findIndex(p => p.id === id)
  if (index === -1) throw new Error('User profile not found')
  userProfiles.splice(index, 1)
}

// Calculate % change from price at publish to last price
export async function calculatePriceChange(priceAtPublish: number, lastPrice: number) {
  if (priceAtPublish <= 0) return 0
  return ((lastPrice - priceAtPublish) / priceAtPublish) * 100
}

// Get badge color based on % change
export function getBadgeColor(percentChange: number) {
  if (percentChange > 0) return 'positive'
  if (percentChange < 0) return 'negative'
  return 'neutral'
}

// Get badge text based on % change
export function getBadgeText(percentChange: number) {
  const absChange = Math.abs(percentChange)
  if (absChange < 1) return 'Flat'
  if (absChange < 5) return 'Small move'
  if (absChange < 10) return 'Moderate'
  if (absChange < 20) return 'Significant'
  return 'Major'
}

// New: Transaction & Balance functions
export async function initTransactions() {
  await db.initTransactions()
}

export async function createDepositTransaction(data: Omit<db.DepositTransaction, 'id' | 'createdAt'>) {
  return await db.createDepositTransaction(data)
}

export async function updateDepositTransaction(id: string, status: 'approved' | 'rejected') {
  return await db.updateDepositTransaction(id, status)
}

export async function createWithdrawalTransaction(data: Omit<db.WithdrawalTransaction, 'id' | 'requestedAt'>) {
  return await db.createWithdrawalTransaction(data)
}

export async function updateWithdrawalTransaction(id: string, status: 'approved' | 'rejected') {
  return await db.updateWithdrawalTransaction(id, status)
//
// ===== NEW: Server Function Exports =====
export type { StakingRequest, StakeEarnings, UserSecurityCode, APYConfiguration, MessageBroadcast, UserMessage } from './zod'

export async function getStakingRequests(filters?: { status?: string; userId?: string }) {
  return await db.getStakingRequests(filters)
}

export async function createStakingRequest(data: Omit<StakingRequest, 'id' | 'createdAt'>) {
  return await db.createStakingRequest(data)
}

export async function updateStakingRequest(id: string, data: Partial<StakingRequest>) {
  return await db.updateStakingRequest(id, data)
}

export async function getStakeEarnings(filters?: { userId?: string; stakeId?: string }) {
  return await db.getStakeEarnings(filters)
}

export async function createStakeEarnings(data: Omit<StakeEarnings, 'id' | 'createdAt'>) {
  return await db.createStakeEarnings(data)
}

export async function getUserSecurityCodes(userId: string) {
  return await db.getUserSecurityCodes(userId)
}

export async function createUserSecurityCode(data: Omit<UserSecurityCode, 'id'>) {
  return await db.createUserSecurityCode(data)
}

export async function updateUserSecurityCode(id: string, data: Partial<UserSecurityCode>) {
  return await db.updateUserSecurityCode(id, data)
}

export async function getAPYConfigurations(ticker?: string) {
  return await db.getAPYConfigurations(ticker)
}

export async function createAPYConfiguration(data: Omit<APYConfiguration, 'id'>) {
  return await db.createAPYConfiguration(data)
}

export async function updateAPYConfiguration(id: string, data: Partial<APYConfiguration>) {
  return await db.updateAPYConfiguration(id, data)
}

export async function getMessageBroadcasts(activeOnly?: boolean) {
  return await db.getMessageBroadcasts(activeOnly)
}

export async function createMessageBroadcast(data: Omit<MessageBroadcast, 'id' | 'createdAt'>) {
  return await db.createMessageBroadcast(data)
}

export async function updateMessageBroadcast(id: string, data: Partial<MessageBroadcast>) {
  return await db.updateMessageBroadcast(id, data)
}

export async function getUserMessages(userId: string) {
  return await db.getUserMessages(userId)
}

export async function createUserMessage(data: Omit<UserMessage, 'id' | 'createdAt'>) {
  return await db.createUserMessage(data)
}
}

export async function getUserBalance(userId: string) {
  return await db.getUserBalance(userId)
}

export async function getDepositTransactions(filters?: { status?: string; userId?: string }) {
  return await db.getDepositTransactions(filters)
}

export async function getWithdrawalTransactions(filters?: { status?: string; userId?: string }) {
  return await db.getWithdrawalTransactions(filters)
}