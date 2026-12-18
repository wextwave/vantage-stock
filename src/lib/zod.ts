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
export const insertUserProfileSchema = userProfileSchema.omit({ email: true }) // email handled by auth