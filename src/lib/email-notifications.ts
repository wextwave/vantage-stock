import type { DepositTransaction, WithdrawalTransaction } from './db'

// Email notification service
// In production, this would integrate with EmailJS, SendGrid, or another email service

// Notification types
export enum NotificationType {
  DepositApproved = 'deposit_approved',
  DepositRejected = 'deposit_rejected',
  WithdrawalApproved = 'withdrawal_approved',
  WithdrawalRejected = 'withdrawal_rejected',
}

// Notification template interfaces
export interface DepositNotification {
  type: NotificationType.DepositApproved | NotificationType.DepositRejected
  userEmail: string
  userName: string
  amount: number
  status: 'approved' | 'rejected'
  transactionId: string
  timestamp: Date
}

export interface WithdrawalNotification {
  type: NotificationType.WithdrawalApproved | NotificationType.WithdrawalRejected
  userEmail: string
  userName: string
  amount: number
  status: 'approved' | 'rejected'
  transactionId: string
  timestamp: Date
}

// Send deposit approval notification
export async function sendDepositNotification(notification: DepositNotification): Promise<boolean> {
  // In a real implementation, this would call an email service API
  // For now, we'll log the notification and return true
  console.log('📧 Deposit Notification:', {
    to: notification.userEmail,
    subject: `${notification.status.charAt(0).toUpperCase() + notification.status.slice(1)} Deposit`,
    amount: notification.amount,
    transactionId: notification.transactionId,
  })

  // Here you would integrate with:
  // - EmailJS: emailjs.send(service_id, template_id, template_params)
  // - SendGrid: mail.send(...)
  // - Amazon SES: ses.sendEmail(...)
  // - Postmark: postmark.send(...)

  return true
}

// Send withdrawal approval notification
export async function sendWithdrawalNotification(notification: WithdrawalNotification): Promise<boolean> {
  // In a real implementation, this would call an email service API
  console.log('📧 Withdrawal Notification:', {
    to: notification.userEmail,
    subject: `${notification.status.charAt(0).toUpperCase() + notification.status.slice(1)} Withdrawal`,
    amount: notification.amount,
    transactionId: notification.transactionId,
  })

  return true
}

// Format currency for display
export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`
}

// Get status text for email
export function getStatusText(status: 'approved' | 'rejected'): string {
  if (status === 'approved') return 'Approved'
  return 'Rejected'
}

// Get status color for email
export function getStatusColor(status: 'approved' | 'rejected'): string {
  if (status === 'approved') return 'green'
  return 'red'
}

// Mock user email lookup - in production this would come from user profile
export async function getUserEmail(userId: string): Promise<string | null> {
  const users = await import('../lib/db').then((mod) => mod.getUserProfiles())
  const user = users.find((u: any) => u.id === userId)
  return user?.email ?? null
}

// Send notification for deposit status change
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

  const amount = (await import('../lib/db')).then(
    (mod) => mod.getDepositTransactions({ status: 'pending' })
  ).then((deposits) => {
    const deposit = deposits.find((d: any) => d.id === depositId)
    return deposit?.amount ?? 0
  })

  // Get the amount from the deposit transaction
  const { data: deposits } = await import('../lib/db').then(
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

// Send notification for withdrawal status change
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

  const { data: withdrawals } = await import('../lib/db').then(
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