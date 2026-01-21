// Account types
export type AccountStatus = 'online' | 'offline' | 'error' | 'verification' | 'restricted'
export type Platform = 'facebook' | 'instagram' | 'google' | 'telegram' | 'twitter' | 'tiktok' | 'linkedin' | 'discord'

export interface Account {
  id: string
  name: string
  platform: Platform
  status: AccountStatus
  pools: string[]
  assignedTo: string[]
  notes: string
  createdAt: string
  lastUsed: string
  todayTasks: number
  successRate: number
  totalTasks: number
}

// Pool types
export type ScheduleStrategy = 'round_robin' | 'priority_available' | 'smart_match' | 'custom'

export interface Pool {
  id: string
  name: string
  description: string
  strategy: ScheduleStrategy
  accountCount: number
  onlineCount: number
  errorCount: number
  todayTasks: number
  maxConcurrency: number
  minInterval: number
  cooldownMinutes: number
  dailyLimit: number
}

// Task types
export type TaskType = 'nurturing' | 'collection' | 'broadcast'
export type TaskStatus = 'pending' | 'running' | 'completed' | 'failed' | 'partial'

export interface Task {
  id: string
  name: string
  type: TaskType
  poolId: string
  poolName: string
  status: TaskStatus
  progress: number
  total: number
  success: number
  failed: number
  createdAt: string
  startedAt?: string
  completedAt?: string
}

// Result types
export interface CollectionResult {
  id: string
  taskId: string
  taskName: string
  keyword: string
  title: string
  link: string
  rank: number
  collectedAt: string
}

export interface BroadcastRecord {
  id: string
  taskId: string
  taskName: string
  recipient: string
  platform: Platform
  status: 'success' | 'failed'
  sentAt: string
  failReason?: string
}

export interface NurturingLog {
  id: string
  accountId: string
  accountName: string
  platform: Platform
  action: 'browse' | 'like' | 'comment' | 'post' | 'follow'
  target: string
  status: 'success' | 'failed'
  timestamp: string
}

// Notification types
export type NotificationType = 'task_complete' | 'account_error' | 'quota_warning' | 'billing'

export interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  read: boolean
  createdAt: string
}

// Team types
export type UserRole = 'admin' | 'operator' | 'readonly'

export interface TeamMember {
  id: string
  name: string
  email: string
  role: UserRole
  accountCount: number
  joinedAt: string
  lastLogin: string
}

// Stats types
export interface DashboardStats {
  totalAccounts: number
  onlineAccounts: number
  errorAccounts: number
  isolatedAccounts: number
  todayTasks: number
  taskSuccessRate: number
  pendingTasks: number
  runningTasks: number
  accountQuota: number
  accountUsed: number
  taskQuota: number
  taskUsed: number
  concurrencyQuota: number
  concurrencyUsed: number
}

// API Key types
export interface ApiKey {
  id: string
  name: string
  keyPreview: string
  permission: 'readonly' | 'readwrite'
  createdAt: string
  lastUsed: string
  ipWhitelist: string[]
}

// Webhook types
export interface Webhook {
  id: string
  name: string
  url: string
  events: string[]
  enabled: boolean
  createdAt: string
}
