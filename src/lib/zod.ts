import { z } from 'zod'

// Stock pick schema
export const stockPickSchema = z.object({
  id: z.string().uuid(),
  company: z.string().min(1, 'Company name required'),
  ticker: z.string().min(1, 'Ticker symbol required').max(10),
  priceAtPublish: z.number().positive('Price must be positive'),
  thesis: z.string().optional(),
  tldr: z.array(z.string()).nonempty('At least one TL;DR bullet required'),
  risks: z.array(z.string()).optional(),
  fullReport: z.string().optional(),
  month: z.string().optional(),
  publishedAt: z.date().optional(),
  status: z.enum(['draft', 'published', 'archived']).default('draft'),
})

// Price snapshot schema
export const priceSnapshotSchema = z.object({
  id: z.string().uuid(),
  ticker: z.string().min(1, 'Ticker required'),
  lastPrice: z.number().positive('Price must be positive'),
  snapshotDate: z.date().default(() => new Date()),
})

// User profile schema
export const userProfileSchema = z.object({
  firstName: z.string().min(1, 'First name required').max(50),
  lastName: z.string().min(1, 'Last name required').max(50),
  displayName: z.string().min(1, 'Display name required').max(50),
  email: z.string().email('Valid email required'),
  country: z.string().optional(),
  timeZone: z.string().optional(),
  experienceLevel: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
})

// Insert schemas (without id)
export const insertStockPickSchema = stockPickSchema.omit({ id: true, publishedAt: true, status: true })
export const insertPriceSnapshotSchema = priceSnapshotSchema.omit({ id: true, snapshotDate: true })
//
// ===== NEW: Staking Schemas =====
export const stakingRequestSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  amount: z.number().positive('Amount must be positive'),
  status: z.enum(['pending', 'approved', 'rejected']).default('pending'),
  createdAt: z.date().default(() => new Date()),
  approvedAt: z.date().optional(),
  rejectedAt: z.date().optional(),
  adminId: z.string().uuid().optional(),
})

export const stakeEarningsSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  stakeId: z.string().uuid(),
  rewardAmount: z.number().positive('Reward amount must be positive'),
  createdAt: z.date().default(() => new Date()),
  transactionId: z.string().uuid().optional(),
})

export const userSecurityCodeSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  securityCode: z.string().min(6, 'Security code must be at least 6 characters'),
  isActive: z.boolean().default(true),
  createdAt: z.date().default(() => new Date()),
  usedAt: z.date().optional(),
})

// ===== NEW: APY Configuration Schemas =====
export const apyConfigurationSchema = z.object({
  ticker: z.string().min(1, 'Ticker required'),
  apyRate: z.number().positive('APY rate must be positive'),
  isActive: z.boolean().default(true),
})

// ===== NEW: Message Broadcast Schemas =====
export const messageBroadcastSchema = z.object({
  id: z.string().uuid(),
  adminId: z.string().uuid(),
  title: z.string().min(1, 'Title required'),
  content: z.string().min(1, 'Content required'),
  targetUserId: z.string().uuid().optional(), // null = broadcast to all
  createdAt: z.date().default(() => new Date()),
  isActive: z.boolean().default(true),
})

export const userMessageSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  message: z.string().min(1, 'Message required'),
  type: z.enum(['incoming', 'outgoing']), // incoming from user, outgoing from admin
  createdAt: z.date().default(() => new Date()),
})

// ===== NEW: Dashboard Header Schemas =====
export const dashboardHeaderSchema = z.object({
  userId: z.string().uuid(),
  // Real-time values will be populated from user balance and staking rewards
})

export type { StockPick, PriceSnapshot, UserProfile } from './zod'
export type {
  StakingRequest,
  StakeEarnings,
  UserSecurityCode,
  APYConfiguration,
  MessageBroadcast,
  UserMessage,
  DashboardHeader,
} from './zod'
export const insertUserProfileSchema = userProfileSchema.omit({ email: true }) // email handled by auth