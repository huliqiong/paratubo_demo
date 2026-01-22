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

// Task Scenario types
export type TaskScenario =
  | 'google_search_nurturing'
  | 'facebook_nurturing'
  | 'facebook_marketing'
  | 'instagram_nurturing'
  | 'google_search_collection'
  | 'telegram_broadcast'
  | 'discord_broadcast'
  | 'email_broadcast'

// Execution Order
export type ExecutionOrder = 'sequential' | 'random'

// Error Handling
export type ErrorHandlingStrategy = 'skip' | 'pause' | 'retry'

export interface TaskErrorHandling {
  onCaptcha: 'skip' | 'pause'
  onFailure: ErrorHandlingStrategy
  retryCount?: number
}

// Schedule Configuration
export type ScheduleFrequency = 'daily' | 'weekly' | 'custom'

export interface TaskSchedule {
  frequency: ScheduleFrequency
  weekdays?: number[] // 0-6, 0=Sunday
  customInterval?: number // days
  timeWindow: {
    start: string // HH:mm
    end: string // HH:mm
  }
  accountInterval: {
    min: number // minutes
    max: number // minutes
  }
}

// Account Source
export interface TaskAccountSource {
  type: 'pool' | 'specific'
  poolId?: string
  accountIds?: string[]
  onlineOnly: boolean
}

// Google Nurturing Config
export type NurturingIntensity = 'light' | 'medium' | 'heavy' | 'custom'

export interface GoogleNurturingParams {
  searchCount: { min: number; max: number }
  searchInterval: { min: number; max: number }
  pageStayTime: { min: number; max: number }
  scrollProbability: number
  clickResultProbability: number
  newTabProbability: number
}

export interface GoogleNurturingConfig {
  keywords: string[]
  intensity: NurturingIntensity
  params: GoogleNurturingParams
}

// Facebook Nurturing Config
export interface FBActionConfig {
  enabled: boolean
  count?: { min: number; max: number }
  duration?: { min: number; max: number }
}

export interface FBNurturingConfig {
  intensity: NurturingIntensity
  actions: {
    readNotification: boolean
    surfNewsFeed: FBActionConfig
    surfStory: FBActionConfig
    likePost: FBActionConfig
    commentPost: FBActionConfig
    watchVideo: FBActionConfig
    addFriend: FBActionConfig
    acceptFriendRequest: boolean
    likeFriendPost: FBActionConfig
    replyDM: boolean
  }
  dailyWebCrawling?: { enabled: boolean; duration: { min: number; max: number } }
}

// Facebook Marketing Config
export interface FBMarketingConfig extends FBNurturingConfig {
  viralPost: {
    enabled: boolean
    count: { min: number; max: number }
    publicGroups: string[]
    assetLibraryId: string
  }
}

// Extended Task type
export interface ExtendedTask extends Task {
  scenario: TaskScenario
  accountSource: TaskAccountSource
  executionOrder: ExecutionOrder
  errorHandling: TaskErrorHandling
  schedule: TaskSchedule
  behaviorConfig: GoogleNurturingConfig | FBNurturingConfig | FBMarketingConfig
}

// Asset Library types
export type AssetType = 'image' | 'video' | 'text'

export interface Asset {
  id: string
  name: string
  url: string
  createdAt: string
  // Extended fields (optional for backward compatibility)
  thumbnail?: string      // Thumbnail URL
  description?: string    // Asset description
  tags?: string[]        // Tags
  fileSize?: number      // File size in bytes
  dimensions?: {         // Image/video dimensions
    width: number
    height: number
  }
  duration?: number      // Video duration in seconds
}

export interface AssetLibrary {
  id: string
  name: string
  type: AssetType
  assets: Asset[]
  createdAt: string
  updatedAt: string
  usedByTasks: number
  // Extended fields
  description?: string   // Library description
  groups?: string[]      // Group list
}
