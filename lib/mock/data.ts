import type {
  Account,
  Pool,
  Task,
  CollectionResult,
  BroadcastRecord,
  NurturingLog,
  Notification,
  TeamMember,
  DashboardStats,
  ApiKey,
  Webhook,
  Platform,
  AccountStatus,
  AssetLibrary,
  TaskScenario,
  NurturingIntensity,
  GoogleNurturingParams,
  FBNurturingConfig,
} from '@/types'

// Helper functions
const randomDate = (daysAgo: number = 30) => {
  const date = new Date()
  date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo))
  return date.toISOString()
}

const randomMinutesAgo = (max: number = 60) => {
  const date = new Date()
  date.setMinutes(date.getMinutes() - Math.floor(Math.random() * max))
  return date.toISOString()
}

// Platforms
export const platforms: Platform[] = ['facebook', 'instagram', 'google', 'telegram', 'twitter', 'tiktok', 'linkedin', 'discord']

export const platformNames: Record<Platform, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  google: 'Google',
  telegram: 'Telegram',
  twitter: 'Twitter/X',
  tiktok: 'TikTok',
  linkedin: 'LinkedIn',
  discord: 'Discord',
}

export const statusNames: Record<AccountStatus, string> = {
  online: '在线',
  offline: '离线',
  error: '异常',
  verification: '需验证',
  restricted: '被限制',
}

// Mock Accounts (50+)
export const mockAccounts: Account[] = [
  { id: '1', name: 'fb_shop_001', platform: 'facebook', status: 'online', pools: ['养号池', '采集池'], assignedTo: ['张三', '李四'], notes: '主力养号账号', createdAt: '2025-12-01', lastUsed: randomMinutesAgo(5), todayTasks: 23, successRate: 96.2, totalTasks: 1247 },
  { id: '2', name: 'fb_shop_002', platform: 'facebook', status: 'online', pools: ['养号池'], assignedTo: ['张三'], notes: '', createdAt: '2025-12-05', lastUsed: randomMinutesAgo(15), todayTasks: 18, successRate: 94.5, totalTasks: 892 },
  { id: '3', name: 'fb_shop_003', platform: 'facebook', status: 'error', pools: ['养号池'], assignedTo: ['李四'], notes: '登录失效', createdAt: '2025-12-10', lastUsed: randomDate(2), todayTasks: 0, successRate: 89.3, totalTasks: 456 },
  { id: '4', name: 'google_acc_001', platform: 'google', status: 'online', pools: ['采集池'], assignedTo: ['张三'], notes: '采集专用', createdAt: '2025-11-20', lastUsed: randomMinutesAgo(30), todayTasks: 45, successRate: 97.8, totalTasks: 2341 },
  { id: '5', name: 'google_acc_002', platform: 'google', status: 'verification', pools: ['采集池'], assignedTo: ['王五'], notes: '需要手机验证', createdAt: '2025-11-25', lastUsed: randomDate(1), todayTasks: 0, successRate: 95.2, totalTasks: 1823 },
  { id: '6', name: 'ig_main_001', platform: 'instagram', status: 'online', pools: ['养号池', '群发池'], assignedTo: ['张三', '李四'], notes: '', createdAt: '2025-12-01', lastUsed: randomMinutesAgo(10), todayTasks: 12, successRate: 91.5, totalTasks: 678 },
  { id: '7', name: 'ig_main_002', platform: 'instagram', status: 'online', pools: ['养号池'], assignedTo: ['王五'], notes: '', createdAt: '2025-12-08', lastUsed: randomMinutesAgo(25), todayTasks: 8, successRate: 93.2, totalTasks: 423 },
  { id: '8', name: 'tg_bot_001', platform: 'telegram', status: 'online', pools: ['采集池', '群发池'], assignedTo: ['张三'], notes: '群采集专用', createdAt: '2025-11-15', lastUsed: randomMinutesAgo(5), todayTasks: 67, successRate: 98.1, totalTasks: 3456 },
  { id: '9', name: 'tg_bot_002', platform: 'telegram', status: 'restricted', pools: [], assignedTo: ['李四'], notes: '被限制发消息', createdAt: '2025-11-20', lastUsed: randomDate(3), todayTasks: 0, successRate: 85.4, totalTasks: 1234 },
  { id: '10', name: 'twitter_main_001', platform: 'twitter', status: 'online', pools: ['养号池'], assignedTo: ['张三'], notes: '', createdAt: '2025-12-01', lastUsed: randomMinutesAgo(45), todayTasks: 15, successRate: 92.3, totalTasks: 567 },
  // Generate more accounts
  ...Array.from({ length: 40 }, (_, i) => ({
    id: String(11 + i),
    name: `${platforms[i % 8]}_acc_${String(i + 1).padStart(3, '0')}`,
    platform: platforms[i % 8],
    status: (['online', 'online', 'online', 'online', 'error', 'verification', 'restricted', 'offline'] as AccountStatus[])[i % 8],
    pools: i % 3 === 0 ? ['养号池'] : i % 3 === 1 ? ['采集池'] : ['群发池'],
    assignedTo: i % 2 === 0 ? ['张三'] : ['李四'],
    notes: '',
    createdAt: randomDate(60),
    lastUsed: randomMinutesAgo(120),
    todayTasks: Math.floor(Math.random() * 30),
    successRate: 85 + Math.random() * 15,
    totalTasks: Math.floor(Math.random() * 2000),
  })),
]

// Mock Pools
export const mockPools: Pool[] = [
  { id: '1', name: '养号池', description: '用于日常养号操作', strategy: 'round_robin', accountCount: 45, onlineCount: 42, errorCount: 3, todayTasks: 234, maxConcurrency: 10, minInterval: 30, cooldownMinutes: 5, dailyLimit: 100 },
  { id: '2', name: '采集池', description: '用于数据采集任务', strategy: 'priority_available', accountCount: 68, onlineCount: 65, errorCount: 3, todayTasks: 1203, maxConcurrency: 20, minInterval: 15, cooldownMinutes: 3, dailyLimit: 200 },
  { id: '3', name: '群发池', description: '用于批量群发消息', strategy: 'smart_match', accountCount: 30, onlineCount: 28, errorCount: 2, todayTasks: 89, maxConcurrency: 5, minInterval: 60, cooldownMinutes: 10, dailyLimit: 50 },
]

// Mock Tasks
export const mockTasks: Task[] = [
  { id: '1', name: 'Google关键词采集_0116', type: 'collection', poolId: '2', poolName: '采集池', status: 'running', progress: 87, total: 100, success: 85, failed: 2, createdAt: randomMinutesAgo(30), startedAt: randomMinutesAgo(25) },
  { id: '2', name: 'FB每日养号-点赞', type: 'nurturing', poolId: '1', poolName: '养号池', status: 'completed', progress: 45, total: 45, success: 45, failed: 0, createdAt: randomMinutesAgo(120), startedAt: randomMinutesAgo(110), completedAt: randomMinutesAgo(60) },
  { id: '3', name: 'TG群发私信', type: 'broadcast', poolId: '3', poolName: '群发池', status: 'partial', progress: 50, total: 50, success: 42, failed: 8, createdAt: randomMinutesAgo(180), startedAt: randomMinutesAgo(170), completedAt: randomMinutesAgo(120) },
  { id: '4', name: 'IG内容发布', type: 'nurturing', poolId: '1', poolName: '养号池', status: 'completed', progress: 12, total: 12, success: 12, failed: 0, createdAt: randomMinutesAgo(240), startedAt: randomMinutesAgo(230), completedAt: randomMinutesAgo(180) },
  { id: '5', name: 'Google Maps商家采集', type: 'collection', poolId: '2', poolName: '采集池', status: 'pending', progress: 0, total: 200, success: 0, failed: 0, createdAt: randomMinutesAgo(10) },
  ...Array.from({ length: 15 }, (_, i) => ({
    id: String(6 + i),
    name: `任务_${String(i + 1).padStart(3, '0')}`,
    type: (['nurturing', 'collection', 'broadcast'] as const)[i % 3],
    poolId: String((i % 3) + 1),
    poolName: ['养号池', '采集池', '群发池'][i % 3],
    status: (['completed', 'completed', 'completed', 'failed', 'partial'] as const)[i % 5],
    progress: i % 5 === 3 ? 30 : 100,
    total: 50 + Math.floor(Math.random() * 100),
    success: 40 + Math.floor(Math.random() * 50),
    failed: Math.floor(Math.random() * 10),
    createdAt: randomDate(7),
    startedAt: randomDate(7),
    completedAt: randomDate(6),
  })),
]

// Mock Collection Results
export const mockCollectionResults: CollectionResult[] = Array.from({ length: 100 }, (_, i) => ({
  id: String(i + 1),
  taskId: '1',
  taskName: 'Google关键词采集_0116',
  keyword: `关键词${Math.floor(i / 10) + 1}`,
  title: `搜索结果标题 ${i + 1} - 这是一个示例搜索结果`,
  link: `https://example${i + 1}.com`,
  rank: (i % 10) + 1,
  collectedAt: randomMinutesAgo(30),
}))

// Mock Broadcast Records
export const mockBroadcastRecords: BroadcastRecord[] = Array.from({ length: 50 }, (_, i) => ({
  id: String(i + 1),
  taskId: '3',
  taskName: 'TG群发私信',
  recipient: `@user_${String(i + 1).padStart(3, '0')}`,
  platform: 'telegram' as Platform,
  status: i % 6 === 0 ? 'failed' : 'success',
  sentAt: randomMinutesAgo(180),
  failReason: i % 6 === 0 ? '用户已屏蔽' : undefined,
}))

// Mock Nurturing Logs
export const mockNurturingLogs: NurturingLog[] = Array.from({ length: 100 }, (_, i) => ({
  id: String(i + 1),
  accountId: String((i % 10) + 1),
  accountName: mockAccounts[(i % 10)].name,
  platform: mockAccounts[(i % 10)].platform,
  action: (['browse', 'like', 'comment', 'post', 'follow'] as const)[i % 5],
  target: i % 5 === 3 ? '图片帖子' : i % 5 === 4 ? `@user_${i}` : `帖子#${1000 + i}`,
  status: i % 15 === 0 ? 'failed' : 'success',
  timestamp: randomMinutesAgo(60),
}))

// Mock Notifications
export const mockNotifications: Notification[] = [
  { id: '1', type: 'account_error', title: '账号异常', message: 'fb_account_023 登录失效，已自动隔离', read: false, createdAt: randomMinutesAgo(10) },
  { id: '2', type: 'task_complete', title: '任务完成', message: 'Google关键词采集_0116 执行完成，成功: 98/100', read: false, createdAt: randomMinutesAgo(30) },
  { id: '3', type: 'quota_warning', title: '配额提醒', message: '今日任务执行量已达 80%', read: true, createdAt: randomMinutesAgo(120) },
  { id: '4', type: 'task_complete', title: '任务完成', message: 'FB每日养号-点赞 执行完成', read: true, createdAt: randomDate(1) },
  { id: '5', type: 'billing', title: '账单提醒', message: '1月账单已生成，请及时支付', read: true, createdAt: randomDate(1) },
]

// Mock Team Members
export const mockTeamMembers: TeamMember[] = [
  { id: '1', name: '张三', email: 'zhang@example.com', role: 'admin', accountCount: 156, joinedAt: '2025-10-01', lastLogin: randomMinutesAgo(5) },
  { id: '2', name: '李四', email: 'li@example.com', role: 'operator', accountCount: 45, joinedAt: '2025-11-15', lastLogin: randomMinutesAgo(120) },
  { id: '3', name: '王五', email: 'wang@example.com', role: 'operator', accountCount: 30, joinedAt: '2025-12-01', lastLogin: randomDate(2) },
  { id: '4', name: '赵六', email: 'zhao@example.com', role: 'readonly', accountCount: 0, joinedAt: '2025-12-10', lastLogin: randomDate(5) },
]

// Mock Dashboard Stats
export const mockDashboardStats: DashboardStats = {
  totalAccounts: 156,
  onlineAccounts: 142,
  errorAccounts: 8,
  isolatedAccounts: 6,
  todayTasks: 2847,
  taskSuccessRate: 94.2,
  pendingTasks: 23,
  runningTasks: 12,
  accountQuota: 200,
  accountUsed: 156,
  taskQuota: 10000,
  taskUsed: 2847,
  concurrencyQuota: 20,
  concurrencyUsed: 8,
}

// Mock API Keys
export const mockApiKeys: ApiKey[] = [
  { id: '1', name: '生产环境', keyPreview: 'sk-xxxx...xxxx', permission: 'readwrite', createdAt: '2025-12-01', lastUsed: randomMinutesAgo(5), ipWhitelist: ['192.168.1.1', '10.0.0.1'] },
  { id: '2', name: '测试环境', keyPreview: 'sk-yyyy...yyyy', permission: 'readonly', createdAt: '2025-12-15', lastUsed: randomDate(2), ipWhitelist: [] },
]

// Mock Webhooks
export const mockWebhooks: Webhook[] = [
  { id: '1', name: '任务通知', url: 'https://api.example.com/callback', events: ['task_complete', 'task_failed'], enabled: true, createdAt: '2025-12-01' },
  { id: '2', name: '异常告警', url: 'https://api.example.com/alert', events: ['account_error'], enabled: true, createdAt: '2025-12-05' },
]

// Task statistics for charts
export const mockTaskStats = {
  daily: [
    { date: '01/10', success: 1823, failed: 102 },
    { date: '01/11', success: 2012, failed: 89 },
    { date: '01/12', success: 1956, failed: 134 },
    { date: '01/13', success: 2234, failed: 76 },
    { date: '01/14', success: 2456, failed: 98 },
    { date: '01/15', success: 2678, failed: 112 },
    { date: '01/16', success: 2690, failed: 157 },
  ],
  byType: [
    { name: '养号', value: 45, count: 5782 },
    { name: '采集', value: 35, count: 4521 },
    { name: '群发', value: 20, count: 2544 },
  ],
  byPlatform: [
    { name: 'Facebook', value: 35 },
    { name: 'Instagram', value: 25 },
    { name: 'Google', value: 20 },
    { name: 'Telegram', value: 15 },
    { name: '其他', value: 5 },
  ],
}

// Yesterday's business overview for dashboard
export const mockYesterdayOverview = {
  nurturing: {
    accountsExecuted: 45,
    successRate: 96.2,
    byPool: [
      { poolName: 'FB养号池', accounts: 30, successRate: 98.0 },
      { poolName: 'IG养号池', accounts: 15, successRate: 92.0 },
    ],
  },
  collection: {
    dataCollected: 1200,
    successRate: 94.5,
    byPool: [
      { poolName: '采集池', accounts: 68, successRate: 94.5 },
    ],
  },
  broadcast: {
    peopleReached: 500,
    deliveryRate: 88.0,
    byPool: [
      { poolName: 'TG群发池', accounts: 30, deliveryRate: 88.0 },
    ],
  },
}

// Pending issues for dashboard
export const mockPendingIssues = [
  { id: '1', type: 'account_verification', severity: 'warning', title: '2个账号需要验证', detail: 'fb_023, ig_012', link: '/accounts?status=verification' },
  { id: '2', type: 'task_failed', severity: 'warning', title: '1个定时任务执行失败', detail: 'FB每日养号', link: '/tasks?status=failed' },
  { id: '3', type: 'quota_warning', severity: 'info', title: '配额使用超过80%', detail: '任务配额 8,200/10,000', link: '/settings/billing' },
]

// Mock Asset Libraries
export const mockAssetLibraries: AssetLibrary[] = [
  {
    id: '1',
    name: 'FB营销海报-1月',
    type: 'image',
    description: '1月份Facebook营销活动专用海报素材',
    assets: Array.from({ length: 15 }, (_, i) => ({
      id: String(i + 1),
      name: `poster${i + 1}.jpg`,
      url: `/assets/poster${i + 1}.jpg`,
      thumbnail: `/assets/poster${i + 1}.jpg`,
      description: `营销海报 ${i + 1}`,
      tags: ['营销', 'Facebook', '海报'],
      fileSize: 1024 * (200 + i * 10),
      dimensions: { width: 1080, height: 1080 },
      createdAt: `2026-01-${String(i + 1).padStart(2, '0')}T10:00:00.000Z`,
    })),
    createdAt: '2026-01-01',
    updatedAt: '2026-01-19',
    usedByTasks: 3,
  },
  {
    id: '2',
    name: '产品宣传图',
    type: 'image',
    description: '产品展示和宣传用图片素材',
    assets: Array.from({ length: 8 }, (_, i) => ({
      id: String(i + 1),
      name: `product${i + 1}.png`,
      url: `/assets/product${i + 1}.png`,
      thumbnail: `/assets/product${i + 1}.png`,
      description: `产品图 ${i + 1}`,
      tags: ['产品', '宣传'],
      fileSize: 1024 * (150 + i * 15),
      dimensions: { width: 800, height: 600 },
      createdAt: `2026-01-${String(5 + i).padStart(2, '0')}T12:00:00.000Z`,
    })),
    createdAt: '2026-01-05',
    updatedAt: '2026-01-16',
    usedByTasks: 1,
  },
  {
    id: '3',
    name: '通用文案库',
    type: 'text',
    description: '各类营销和推广文案模板',
    assets: Array.from({ length: 50 }, (_, i) => ({
      id: String(i + 1),
      name: `文案${i + 1}`,
      url: '',
      description: `通用营销文案模板 ${i + 1}`,
      tags: i % 3 === 0 ? ['促销', '营销'] : i % 3 === 1 ? ['产品介绍'] : ['节日祝福'],
      createdAt: `2025-12-${String(20 + (i % 11)).padStart(2, '0')}T14:00:00.000Z`,
    })),
    createdAt: '2025-12-20',
    updatedAt: '2026-01-14',
    usedByTasks: 2,
  },
  {
    id: '4',
    name: '节日促销素材',
    type: 'image',
    description: '节日和促销活动专用图片素材',
    assets: Array.from({ length: 20 }, (_, i) => ({
      id: String(i + 1),
      name: `promo${i + 1}.jpg`,
      url: `/assets/promo${i + 1}.jpg`,
      thumbnail: `/assets/promo${i + 1}.jpg`,
      description: `促销素材 ${i + 1}`,
      tags: ['促销', '节日', '活动'],
      fileSize: 1024 * (180 + i * 12),
      dimensions: { width: 1200, height: 800 },
      createdAt: `2025-12-${String(15 + (i % 16)).padStart(2, '0')}T16:00:00.000Z`,
    })),
    createdAt: '2025-12-15',
    updatedAt: '2026-01-07',
    usedByTasks: 0,
  },
]

// Task scenario display names
export const taskScenarioNames: Record<TaskScenario, string> = {
  google_search_nurturing: 'Google 搜索养号',
  facebook_nurturing: 'Facebook 养号',
  facebook_marketing: 'Facebook 营销',
  instagram_nurturing: 'Instagram 浏览养号',
  google_search_collection: 'Google 搜索采集',
  telegram_broadcast: 'Telegram 群发',
  discord_broadcast: 'Discord 群发',
  email_broadcast: '邮件群发',
}

// Intensity presets for Google Nurturing
export const googleNurturingPresets: Record<Exclude<NurturingIntensity, 'custom'>, GoogleNurturingParams> = {
  light: {
    searchCount: { min: 2, max: 3 },
    searchInterval: { min: 45, max: 90 },
    pageStayTime: { min: 10, max: 30 },
    scrollProbability: 60,
    clickResultProbability: 40,
    newTabProbability: 20,
  },
  medium: {
    searchCount: { min: 3, max: 5 },
    searchInterval: { min: 30, max: 60 },
    pageStayTime: { min: 15, max: 45 },
    scrollProbability: 80,
    clickResultProbability: 60,
    newTabProbability: 30,
  },
  heavy: {
    searchCount: { min: 5, max: 8 },
    searchInterval: { min: 20, max: 45 },
    pageStayTime: { min: 20, max: 60 },
    scrollProbability: 90,
    clickResultProbability: 80,
    newTabProbability: 50,
  },
}

// Intensity presets for Facebook Nurturing
export const fbNurturingPresets: Record<Exclude<NurturingIntensity, 'custom'>, FBNurturingConfig['actions']> = {
  light: {
    readNotification: true,
    surfNewsFeed: { enabled: true, duration: { min: 30, max: 60 } },
    surfStory: { enabled: true, count: { min: 1, max: 1 } },
    likePost: { enabled: true, count: { min: 1, max: 1 } },
    commentPost: { enabled: true, count: { min: 0, max: 1 } },
    watchVideo: { enabled: true, count: { min: 1, max: 1 } },
    addFriend: { enabled: true, count: { min: 1, max: 1 } },
    acceptFriendRequest: true,
    likeFriendPost: { enabled: true, count: { min: 1, max: 1 } },
    replyDM: true,
  },
  medium: {
    readNotification: true,
    surfNewsFeed: { enabled: true, duration: { min: 30, max: 180 } },
    surfStory: { enabled: true, count: { min: 1, max: 3 } },
    likePost: { enabled: true, count: { min: 1, max: 3 } },
    commentPost: { enabled: true, count: { min: 1, max: 3 } },
    watchVideo: { enabled: true, count: { min: 1, max: 3 } },
    addFriend: { enabled: true, count: { min: 1, max: 3 } },
    acceptFriendRequest: true,
    likeFriendPost: { enabled: true, count: { min: 1, max: 3 } },
    replyDM: true,
  },
  heavy: {
    readNotification: true,
    surfNewsFeed: { enabled: true, duration: { min: 60, max: 300 } },
    surfStory: { enabled: true, count: { min: 2, max: 5 } },
    likePost: { enabled: true, count: { min: 2, max: 5 } },
    commentPost: { enabled: true, count: { min: 2, max: 4 } },
    watchVideo: { enabled: true, count: { min: 2, max: 5 } },
    addFriend: { enabled: true, count: { min: 2, max: 4 } },
    acceptFriendRequest: true,
    likeFriendPost: { enabled: true, count: { min: 2, max: 5 } },
    replyDM: true,
  },
}

