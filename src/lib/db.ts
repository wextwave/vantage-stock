import type { StockPick, PriceSnapshot, UserProfile } from './zod'

// In-memory database (replace with real DB in production)
let stockPicks: StockPick[] = []
let priceSnapshots: PriceSnapshot[] = []
let userProfiles: UserProfile[] = []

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