# 任务模块实现计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 实现任务模块的完整创建流程，包括 Google 搜索养号、Facebook 养号、Facebook 营销任务，以及素材库模块。

**Architecture:**
- 重构现有的 `/tasks/create` 页面，改为场景选择弹窗 + 独立的场景创建页面
- 每个场景有独立的创建页面，共享通用组件（步骤导航、账号选择、执行计划）
- 新增素材库模块作为独立资源管理

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS, Radix UI, Lucide Icons

---

## Phase 1: 基础设施

### Task 1: 扩展类型定义

**Files:**
- Modify: `types/index.ts`

**Step 1: 添加任务场景类型**

在 `types/index.ts` 末尾添加：

```typescript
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
}

export interface AssetLibrary {
  id: string
  name: string
  type: AssetType
  assets: Asset[]
  createdAt: string
  updatedAt: string
  usedByTasks: number
}
```

**Step 2: 验证类型无错误**

Run: `npx tsc --noEmit`
Expected: 无错误输出

**Step 3: Commit**

```bash
git add types/index.ts
git commit -m "feat(types): add task scenario and asset library types"
```

---

### Task 2: 添加 Mock 数据

**Files:**
- Modify: `lib/mock/data.ts`

**Step 1: 添加素材库 Mock 数据**

在 `lib/mock/data.ts` 末尾添加：

```typescript
// Mock Asset Libraries
export const mockAssetLibraries: AssetLibrary[] = [
  {
    id: '1',
    name: 'FB营销海报-1月',
    type: 'image',
    assets: Array.from({ length: 15 }, (_, i) => ({
      id: String(i + 1),
      name: `poster${i + 1}.jpg`,
      url: `/assets/poster${i + 1}.jpg`,
      createdAt: randomDate(30),
    })),
    createdAt: '2026-01-01',
    updatedAt: '2026-01-19',
    usedByTasks: 3,
  },
  {
    id: '2',
    name: '产品宣传图',
    type: 'image',
    assets: Array.from({ length: 8 }, (_, i) => ({
      id: String(i + 1),
      name: `product${i + 1}.png`,
      url: `/assets/product${i + 1}.png`,
      createdAt: randomDate(30),
    })),
    createdAt: '2026-01-05',
    updatedAt: '2026-01-16',
    usedByTasks: 1,
  },
  {
    id: '3',
    name: '通用文案库',
    type: 'text',
    assets: Array.from({ length: 50 }, (_, i) => ({
      id: String(i + 1),
      name: `文案${i + 1}`,
      url: '',
      createdAt: randomDate(30),
    })),
    createdAt: '2025-12-20',
    updatedAt: '2026-01-14',
    usedByTasks: 2,
  },
  {
    id: '4',
    name: '节日促销素材',
    type: 'image',
    assets: Array.from({ length: 20 }, (_, i) => ({
      id: String(i + 1),
      name: `promo${i + 1}.jpg`,
      url: `/assets/promo${i + 1}.jpg`,
      createdAt: randomDate(30),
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
```

**Step 2: 添加类型导入**

在文件顶部的 import 语句中添加新类型：

```typescript
import type {
  // ... existing imports ...
  AssetLibrary,
  TaskScenario,
  NurturingIntensity,
  GoogleNurturingParams,
  FBNurturingConfig,
} from '@/types'
```

**Step 3: 验证无错误**

Run: `npx tsc --noEmit`
Expected: 无错误输出

**Step 4: Commit**

```bash
git add lib/mock/data.ts
git commit -m "feat(mock): add asset library and task preset data"
```

---

## Phase 2: 通用组件

### Task 3: 创建步骤导航组件

**Files:**
- Create: `components/task/step-nav.tsx`

**Step 1: 创建步骤导航组件**

```typescript
"use client"

import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface Step {
  id: number
  name: string
}

interface StepNavProps {
  steps: Step[]
  currentStep: number
}

export function StepNav({ steps, currentStep }: StepNavProps) {
  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center">
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium",
                currentStep > step.id
                  ? "bg-primary text-primary-foreground"
                  : currentStep === step.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {currentStep > step.id ? (
                <Check className="h-4 w-4" />
              ) : (
                step.id
              )}
            </div>
            <span
              className={cn(
                "text-sm font-medium",
                currentStep >= step.id ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {step.name}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={cn(
                "mx-4 h-0.5 w-16",
                currentStep > step.id ? "bg-primary" : "bg-muted"
              )}
            />
          )}
        </div>
      ))}
    </div>
  )
}
```

**Step 2: 验证组件无错误**

Run: `npx tsc --noEmit`
Expected: 无错误输出

**Step 3: Commit**

```bash
git add components/task/step-nav.tsx
git commit -m "feat(components): add StepNav component for task creation wizard"
```

---

### Task 4: 创建账号选择组件

**Files:**
- Create: `components/task/account-selector.tsx`

**Step 1: 创建账号选择组件**

```typescript
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { mockPools, mockAccounts, platformNames } from "@/lib/mock/data"
import type { TaskAccountSource, ExecutionOrder, Platform, AccountStatus } from "@/types"

interface AccountSelectorProps {
  value: TaskAccountSource
  onChange: (value: TaskAccountSource) => void
  executionOrder: ExecutionOrder
  onExecutionOrderChange: (value: ExecutionOrder) => void
  platformFilter?: Platform
}

export function AccountSelector({
  value,
  onChange,
  executionOrder,
  onExecutionOrderChange,
  platformFilter,
}: AccountSelectorProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedAccountIds, setSelectedAccountIds] = useState<string[]>(value.accountIds || [])

  const filteredPools = platformFilter
    ? mockPools // In real app, filter pools by platform
    : mockPools

  const filteredAccounts = platformFilter
    ? mockAccounts.filter((a) => a.platform === platformFilter)
    : mockAccounts

  const handlePoolChange = (poolId: string) => {
    onChange({
      type: 'pool',
      poolId,
      onlineOnly: value.onlineOnly,
    })
  }

  const handleSourceTypeChange = (type: 'pool' | 'specific') => {
    if (type === 'pool') {
      onChange({
        type: 'pool',
        poolId: value.poolId,
        onlineOnly: value.onlineOnly,
      })
    } else {
      onChange({
        type: 'specific',
        accountIds: selectedAccountIds,
        onlineOnly: value.onlineOnly,
      })
    }
  }

  const handleOnlineOnlyChange = (checked: boolean) => {
    onChange({
      ...value,
      onlineOnly: checked,
    })
  }

  const handleConfirmAccounts = () => {
    onChange({
      type: 'specific',
      accountIds: selectedAccountIds,
      onlineOnly: value.onlineOnly,
    })
    setIsDialogOpen(false)
  }

  const toggleAccountSelection = (accountId: string) => {
    setSelectedAccountIds((prev) =>
      prev.includes(accountId)
        ? prev.filter((id) => id !== accountId)
        : [...prev, accountId]
    )
  }

  const getStatusBadge = (status: AccountStatus) => {
    switch (status) {
      case "online":
        return <Badge variant="success">在线</Badge>
      case "offline":
        return <Badge variant="secondary">离线</Badge>
      case "error":
        return <Badge variant="destructive">异常</Badge>
      case "verification":
        return <Badge variant="warning">需验证</Badge>
      case "restricted":
        return <Badge variant="destructive">被限制</Badge>
    }
  }

  const selectedPool = mockPools.find((p) => p.id === value.poolId)

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <Label className="text-base font-medium">选择账号来源</Label>

        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <input
              type="radio"
              id="source-pool"
              name="source-type"
              checked={value.type === 'pool'}
              onChange={() => handleSourceTypeChange('pool')}
              className="mt-1"
            />
            <div className="flex-1 space-y-2">
              <Label htmlFor="source-pool" className="font-normal">
                从号池选择
              </Label>
              {value.type === 'pool' && (
                <>
                  <Select value={value.poolId} onValueChange={handlePoolChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择号池..." />
                    </SelectTrigger>
                    <SelectContent>
                      {filteredPools.map((pool) => (
                        <SelectItem key={pool.id} value={pool.id}>
                          {pool.name} ({pool.accountCount}个账号)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="online-only"
                      checked={value.onlineOnly}
                      onCheckedChange={handleOnlineOnlyChange}
                    />
                    <Label htmlFor="online-only" className="text-sm font-normal">
                      仅使用在线账号 (推荐)
                    </Label>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3">
            <input
              type="radio"
              id="source-specific"
              name="source-type"
              checked={value.type === 'specific'}
              onChange={() => handleSourceTypeChange('specific')}
              className="mt-1"
            />
            <div className="flex-1 space-y-2">
              <Label htmlFor="source-specific" className="font-normal">
                手动选择账号
              </Label>
              {value.type === 'specific' && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    已选择 {selectedAccountIds.length} 个账号
                  </span>
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        选择账号
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>选择账号</DialogTitle>
                        <DialogDescription>
                          选择要执行任务的账号
                        </DialogDescription>
                      </DialogHeader>
                      <div className="max-h-[400px] overflow-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="w-12"></TableHead>
                              <TableHead>账号名称</TableHead>
                              <TableHead>平台</TableHead>
                              <TableHead>状态</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {filteredAccounts.slice(0, 20).map((account) => (
                              <TableRow key={account.id}>
                                <TableCell>
                                  <Checkbox
                                    checked={selectedAccountIds.includes(account.id)}
                                    onCheckedChange={() => toggleAccountSelection(account.id)}
                                  />
                                </TableCell>
                                <TableCell>{account.name}</TableCell>
                                <TableCell>{platformNames[account.platform]}</TableCell>
                                <TableCell>{getStatusBadge(account.status)}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                          取消
                        </Button>
                        <Button onClick={handleConfirmAccounts}>
                          确认选择 ({selectedAccountIds.length})
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t pt-4 space-y-3">
        <Label className="text-base font-medium">执行顺序</Label>
        <RadioGroup value={executionOrder} onValueChange={onExecutionOrderChange}>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="sequential" id="sequential" />
            <Label htmlFor="sequential" className="font-normal">
              顺序执行 <span className="text-muted-foreground text-sm">按账号列表顺序依次执行</span>
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="random" id="random" />
            <Label htmlFor="random" className="font-normal">
              随机执行 <span className="text-muted-foreground text-sm">每次执行时随机打乱账号顺序</span>
            </Label>
          </div>
        </RadioGroup>
      </div>

      <div className="rounded-lg border bg-muted/50 p-3">
        <p className="text-sm text-muted-foreground">
          ℹ️ 任务每次执行时将使用相同的账号列表
        </p>
      </div>
    </div>
  )
}
```

**Step 2: 验证组件无错误**

Run: `npx tsc --noEmit`
Expected: 无错误输出

**Step 3: Commit**

```bash
git add components/task/account-selector.tsx
git commit -m "feat(components): add AccountSelector component for task creation"
```

---

### Task 5: 创建执行计划组件

**Files:**
- Create: `components/task/schedule-config.tsx`

**Step 1: 创建执行计划配置组件**

```typescript
"use client"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import type { TaskSchedule, ScheduleFrequency } from "@/types"

interface ScheduleConfigProps {
  value: TaskSchedule
  onChange: (value: TaskSchedule) => void
}

const weekdayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

const timeOptions = Array.from({ length: 24 }, (_, i) => {
  const hour = String(i).padStart(2, '0')
  return `${hour}:00`
})

export function ScheduleConfig({ value, onChange }: ScheduleConfigProps) {
  const handleFrequencyChange = (frequency: ScheduleFrequency) => {
    onChange({
      ...value,
      frequency,
      weekdays: frequency === 'weekly' ? [1, 2, 3, 4, 5] : undefined,
    })
  }

  const handleWeekdayToggle = (day: number) => {
    const currentWeekdays = value.weekdays || []
    const newWeekdays = currentWeekdays.includes(day)
      ? currentWeekdays.filter((d) => d !== day)
      : [...currentWeekdays, day].sort()
    onChange({
      ...value,
      weekdays: newWeekdays,
    })
  }

  const handleTimeChange = (field: 'start' | 'end', time: string) => {
    onChange({
      ...value,
      timeWindow: {
        ...value.timeWindow,
        [field]: time,
      },
    })
  }

  const handleIntervalChange = (field: 'min' | 'max', val: string) => {
    const num = parseInt(val, 10) || 0
    onChange({
      ...value,
      accountInterval: {
        ...value.accountInterval,
        [field]: num,
      },
    })
  }

  const handleCustomIntervalChange = (val: string) => {
    const num = parseInt(val, 10) || 1
    onChange({
      ...value,
      customInterval: num,
    })
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label className="text-base font-medium">执行频率</Label>
        <RadioGroup value={value.frequency} onValueChange={handleFrequencyChange}>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="daily" id="daily" />
            <Label htmlFor="daily" className="font-normal">每天执行</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="weekly" id="weekly" />
            <Label htmlFor="weekly" className="font-normal">按周执行</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="custom" id="custom" />
            <Label htmlFor="custom" className="font-normal">
              自定义间隔
            </Label>
            {value.frequency === 'custom' && (
              <div className="flex items-center gap-2 ml-2">
                <span className="text-sm">每</span>
                <Input
                  type="number"
                  min={1}
                  value={value.customInterval || 1}
                  onChange={(e) => handleCustomIntervalChange(e.target.value)}
                  className="w-16 h-8"
                />
                <span className="text-sm">天执行一次</span>
              </div>
            )}
          </div>
        </RadioGroup>
      </div>

      {value.frequency === 'weekly' && (
        <div className="space-y-3">
          <Label className="text-sm text-muted-foreground">执行日期</Label>
          <div className="flex flex-wrap gap-2">
            {weekdayNames.map((name, index) => (
              <div key={index} className="flex items-center gap-1">
                <Checkbox
                  id={`weekday-${index}`}
                  checked={value.weekdays?.includes(index)}
                  onCheckedChange={() => handleWeekdayToggle(index)}
                />
                <Label htmlFor={`weekday-${index}`} className="text-sm font-normal">
                  {name}
                </Label>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="border-t pt-4 space-y-3">
        <Label className="text-base font-medium">执行时间窗口</Label>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Label className="text-sm text-muted-foreground">开始时间</Label>
            <Select value={value.timeWindow.start} onValueChange={(v) => handleTimeChange('start', v)}>
              <SelectTrigger className="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {timeOptions.map((time) => (
                  <SelectItem key={time} value={time}>{time}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Label className="text-sm text-muted-foreground">结束时间</Label>
            <Select value={value.timeWindow.end} onValueChange={(v) => handleTimeChange('end', v)}>
              <SelectTrigger className="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {timeOptions.map((time) => (
                  <SelectItem key={time} value={time}>{time}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          ℹ️ 系统将在此时间窗口内随机安排各账号执行
        </p>
      </div>

      <div className="border-t pt-4 space-y-3">
        <Label className="text-base font-medium">账号执行间隔</Label>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            min={1}
            value={value.accountInterval.min}
            onChange={(e) => handleIntervalChange('min', e.target.value)}
            className="w-20"
          />
          <span className="text-sm text-muted-foreground">-</span>
          <Input
            type="number"
            min={1}
            value={value.accountInterval.max}
            onChange={(e) => handleIntervalChange('max', e.target.value)}
            className="w-20"
          />
          <span className="text-sm text-muted-foreground">分钟</span>
        </div>
        <p className="text-sm text-muted-foreground">
          ℹ️ 每个账号开始执行的间隔，避免同时操作
        </p>
      </div>
    </div>
  )
}
```

**Step 2: 验证组件无错误**

Run: `npx tsc --noEmit`
Expected: 无错误输出

**Step 3: Commit**

```bash
git add components/task/schedule-config.tsx
git commit -m "feat(components): add ScheduleConfig component for task creation"
```

---

### Task 6: 创建异常处理配置组件

**Files:**
- Create: `components/task/error-handling-config.tsx`

**Step 1: 创建异常处理配置组件**

```typescript
"use client"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import type { TaskErrorHandling } from "@/types"

interface ErrorHandlingConfigProps {
  value: TaskErrorHandling
  onChange: (value: TaskErrorHandling) => void
}

export function ErrorHandlingConfig({ value, onChange }: ErrorHandlingConfigProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label className="text-base font-medium">遇到验证码时</Label>
        <RadioGroup
          value={value.onCaptcha}
          onValueChange={(v: 'skip' | 'pause') => onChange({ ...value, onCaptcha: v })}
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem value="skip" id="captcha-skip" />
            <Label htmlFor="captcha-skip" className="font-normal">
              跳过该账号，继续执行下一个
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="pause" id="captcha-pause" />
            <Label htmlFor="captcha-pause" className="font-normal">
              暂停任务，等待人工处理
            </Label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-3">
        <Label className="text-base font-medium">账号执行失败时</Label>
        <RadioGroup
          value={value.onFailure}
          onValueChange={(v: 'skip' | 'pause' | 'retry') => onChange({ ...value, onFailure: v })}
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem value="skip" id="failure-skip" />
            <Label htmlFor="failure-skip" className="font-normal">
              跳过该账号，继续执行下一个
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="pause" id="failure-pause" />
            <Label htmlFor="failure-pause" className="font-normal">
              暂停任务，等待人工处理
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="retry" id="failure-retry" />
            <Label htmlFor="failure-retry" className="font-normal">
              重试
            </Label>
            {value.onFailure === 'retry' && (
              <div className="flex items-center gap-1 ml-2">
                <Input
                  type="number"
                  min={1}
                  max={10}
                  value={value.retryCount || 3}
                  onChange={(e) => onChange({ ...value, retryCount: parseInt(e.target.value, 10) || 3 })}
                  className="w-16 h-8"
                />
                <span className="text-sm text-muted-foreground">次后跳过</span>
              </div>
            )}
          </div>
        </RadioGroup>
      </div>
    </div>
  )
}
```

**Step 2: 验证组件无错误**

Run: `npx tsc --noEmit`
Expected: 无错误输出

**Step 3: Commit**

```bash
git add components/task/error-handling-config.tsx
git commit -m "feat(components): add ErrorHandlingConfig component for task creation"
```

---

## Phase 3: 场景选择弹窗

### Task 7: 创建场景选择弹窗组件

**Files:**
- Create: `components/task/scenario-selector.tsx`

**Step 1: 创建场景选择弹窗**

```typescript
"use client"

import { useRouter } from "next/navigation"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Facebook, Instagram, Send, MessageCircle, Mail } from "lucide-react"

interface ScenarioSelectorProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const scenarios = {
  nurturing: {
    title: "养号",
    items: [
      { id: "google_search_nurturing", name: "Google 搜索养号", icon: Search, href: "/tasks/create/google-nurturing" },
      { id: "facebook_nurturing", name: "Facebook 养号", icon: Facebook, href: "/tasks/create/facebook-nurturing" },
      { id: "facebook_marketing", name: "Facebook 营销", icon: Facebook, href: "/tasks/create/facebook-marketing" },
      { id: "instagram_nurturing", name: "Instagram 浏览养号", icon: Instagram, href: "/tasks/create/instagram-nurturing" },
    ],
  },
  collection: {
    title: "采集",
    items: [
      { id: "google_search_collection", name: "Google 搜索采集", icon: Search, href: "/tasks/create/google-collection" },
      { id: "social_collection", name: "社交媒体采集", icon: MessageCircle, href: "/tasks/create/social-collection" },
    ],
  },
  broadcast: {
    title: "群发",
    items: [
      { id: "telegram_broadcast", name: "Telegram 群发", icon: Send, href: "/tasks/create/telegram-broadcast" },
      { id: "discord_broadcast", name: "Discord 群发", icon: MessageCircle, href: "/tasks/create/discord-broadcast" },
      { id: "email_broadcast", name: "邮件群发", icon: Mail, href: "/tasks/create/email-broadcast" },
    ],
  },
}

export function ScenarioSelector({ open, onOpenChange }: ScenarioSelectorProps) {
  const router = useRouter()

  const handleSelect = (href: string) => {
    onOpenChange(false)
    router.push(href)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>选择任务场景</DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          {Object.entries(scenarios).map(([key, group]) => (
            <div key={key} className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground">{group.title}</h3>
              <div className="grid grid-cols-4 gap-3">
                {group.items.map((item) => (
                  <Card
                    key={item.id}
                    className="cursor-pointer transition-colors hover:border-primary hover:bg-primary/5"
                    onClick={() => handleSelect(item.href)}
                  >
                    <CardContent className="flex flex-col items-center justify-center p-4 text-center">
                      <item.icon className="h-6 w-6 mb-2 text-muted-foreground" />
                      <span className="text-sm font-medium">{item.name}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
```

**Step 2: 验证组件无错误**

Run: `npx tsc --noEmit`
Expected: 无错误输出

**Step 3: Commit**

```bash
git add components/task/scenario-selector.tsx
git commit -m "feat(components): add ScenarioSelector dialog for task creation"
```

---

### Task 8: 更新任务列表页集成场景选择弹窗

**Files:**
- Modify: `app/(dashboard)/tasks/page.tsx`

**Step 1: 导入场景选择组件并添加状态**

在文件顶部添加导入，并添加弹窗状态：

```typescript
// 在现有导入后添加
import { ScenarioSelector } from "@/components/task/scenario-selector"

// 在组件内添加状态
const [isScenarioSelectorOpen, setIsScenarioSelectorOpen] = useState(false)
```

**Step 2: 修改创建任务按钮**

将原来的 Link 改为打开弹窗：

```typescript
// 原来的代码
<Button asChild>
  <Link href="/tasks/create">
    <Plus className="mr-2 h-4 w-4" />
    创建任务
  </Link>
</Button>

// 改为
<Button onClick={() => setIsScenarioSelectorOpen(true)}>
  <Plus className="mr-2 h-4 w-4" />
  创建任务
</Button>
```

**Step 3: 添加弹窗组件**

在组件返回的 JSX 末尾添加：

```typescript
{/* Scenario Selector */}
<ScenarioSelector
  open={isScenarioSelectorOpen}
  onOpenChange={setIsScenarioSelectorOpen}
/>
```

**Step 4: 验证页面正常工作**

Run: `npm run dev`
Expected: 点击"创建任务"按钮弹出场景选择弹窗

**Step 5: Commit**

```bash
git add app/(dashboard)/tasks/page.tsx
git commit -m "feat(tasks): integrate ScenarioSelector dialog in tasks page"
```

---

## Phase 4: Google 搜索养号任务创建页

### Task 9: 创建 Google 养号行为配置组件

**Files:**
- Create: `components/task/google-nurturing-config.tsx`

**Step 1: 创建 Google 养号行为配置组件**

```typescript
"use client"

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"
import { googleNurturingPresets } from "@/lib/mock/data"
import type { GoogleNurturingConfig, NurturingIntensity } from "@/types"

interface GoogleNurturingConfigProps {
  value: GoogleNurturingConfig
  onChange: (value: GoogleNurturingConfig) => void
}

const intensityLabels: Record<Exclude<NurturingIntensity, 'custom'>, { label: string; time: string }> = {
  light: { label: "轻度", time: "5-10分钟" },
  medium: { label: "中度", time: "15-25分钟" },
  heavy: { label: "重度", time: "30-45分钟" },
}

export function GoogleNurturingConfigComponent({ value, onChange }: GoogleNurturingConfigProps) {
  const [isParamsOpen, setIsParamsOpen] = useState(false)

  const handleKeywordsChange = (text: string) => {
    const keywords = text.split('\n').filter((k) => k.trim())
    onChange({ ...value, keywords })
  }

  const handleIntensityChange = (intensity: NurturingIntensity) => {
    if (intensity === 'custom') {
      onChange({ ...value, intensity })
    } else {
      onChange({
        ...value,
        intensity,
        params: googleNurturingPresets[intensity],
      })
    }
  }

  const handleParamChange = (
    field: keyof GoogleNurturingConfig['params'],
    subField: 'min' | 'max' | null,
    val: string
  ) => {
    const num = parseInt(val, 10) || 0
    if (subField) {
      onChange({
        ...value,
        intensity: 'custom',
        params: {
          ...value.params,
          [field]: {
            ...(value.params[field] as { min: number; max: number }),
            [subField]: num,
          },
        },
      })
    } else {
      onChange({
        ...value,
        intensity: 'custom',
        params: {
          ...value.params,
          [field]: num,
        },
      })
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label className="text-base font-medium">搜索关键词 *</Label>
        <Textarea
          placeholder="每行一个关键词，系统将随机选择"
          className="min-h-[150px]"
          value={value.keywords.join('\n')}
          onChange={(e) => handleKeywordsChange(e.target.value)}
        />
        <p className="text-sm text-muted-foreground">
          已输入 {value.keywords.length} 个关键词
        </p>
      </div>

      <div className="border-t pt-4 space-y-3">
        <Label className="text-base font-medium">养号强度</Label>
        <div className="grid grid-cols-3 gap-3">
          {(['light', 'medium', 'heavy'] as const).map((intensity) => (
            <div
              key={intensity}
              className={cn(
                "flex flex-col items-center justify-center rounded-lg border p-4 cursor-pointer transition-colors",
                value.intensity === intensity
                  ? "border-primary bg-primary/5"
                  : "hover:border-primary/50"
              )}
              onClick={() => handleIntensityChange(intensity)}
            >
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "h-3 w-3 rounded-full border-2",
                    value.intensity === intensity
                      ? "border-primary bg-primary"
                      : "border-muted-foreground"
                  )}
                />
                <span className="font-medium">{intensityLabels[intensity].label}</span>
              </div>
              <span className="text-sm text-muted-foreground mt-1">
                {intensityLabels[intensity].time}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Collapsible open={isParamsOpen} onOpenChange={setIsParamsOpen}>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" className="w-full justify-center">
            查看详细参数
            {isParamsOpen ? (
              <ChevronUp className="ml-2 h-4 w-4" />
            ) : (
              <ChevronDown className="ml-2 h-4 w-4" />
            )}
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="space-y-4 rounded-lg border p-4 mt-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm">搜索次数 (次/账号)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    min={1}
                    value={value.params.searchCount.min}
                    onChange={(e) => handleParamChange('searchCount', 'min', e.target.value)}
                    className="w-20"
                  />
                  <span>-</span>
                  <Input
                    type="number"
                    min={1}
                    value={value.params.searchCount.max}
                    onChange={(e) => handleParamChange('searchCount', 'max', e.target.value)}
                    className="w-20"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm">搜索间隔 (秒)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    min={1}
                    value={value.params.searchInterval.min}
                    onChange={(e) => handleParamChange('searchInterval', 'min', e.target.value)}
                    className="w-20"
                  />
                  <span>-</span>
                  <Input
                    type="number"
                    min={1}
                    value={value.params.searchInterval.max}
                    onChange={(e) => handleParamChange('searchInterval', 'max', e.target.value)}
                    className="w-20"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm">页面停留 (秒)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    min={1}
                    value={value.params.pageStayTime.min}
                    onChange={(e) => handleParamChange('pageStayTime', 'min', e.target.value)}
                    className="w-20"
                  />
                  <span>-</span>
                  <Input
                    type="number"
                    min={1}
                    value={value.params.pageStayTime.max}
                    onChange={(e) => handleParamChange('pageStayTime', 'max', e.target.value)}
                    className="w-20"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm">滚动概率 (%)</Label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={value.params.scrollProbability}
                  onChange={(e) => handleParamChange('scrollProbability', null, e.target.value)}
                  className="w-20"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">点击结果概率 (%)</Label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={value.params.clickResultProbability}
                  onChange={(e) => handleParamChange('clickResultProbability', null, e.target.value)}
                  className="w-20"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">打开新标签概率 (%)</Label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={value.params.newTabProbability}
                  onChange={(e) => handleParamChange('newTabProbability', null, e.target.value)}
                  className="w-20"
                />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              ℹ️ 修改参数后将切换为"自定义"模式
            </p>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
```

**Step 2: 验证组件无错误**

Run: `npx tsc --noEmit`
Expected: 无错误输出

**Step 3: Commit**

```bash
git add components/task/google-nurturing-config.tsx
git commit -m "feat(components): add GoogleNurturingConfig component"
```

---

### Task 10: 创建 Google 养号任务创建页面

**Files:**
- Create: `app/(dashboard)/tasks/create/google-nurturing/page.tsx`

**Step 1: 创建页面文件**

```typescript
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ChevronLeft, ChevronRight, Check } from "lucide-react"
import { StepNav } from "@/components/task/step-nav"
import { AccountSelector } from "@/components/task/account-selector"
import { ScheduleConfig } from "@/components/task/schedule-config"
import { ErrorHandlingConfig } from "@/components/task/error-handling-config"
import { GoogleNurturingConfigComponent } from "@/components/task/google-nurturing-config"
import { googleNurturingPresets, mockPools } from "@/lib/mock/data"
import type {
  TaskAccountSource,
  ExecutionOrder,
  TaskSchedule,
  TaskErrorHandling,
  GoogleNurturingConfig,
} from "@/types"

const steps = [
  { id: 1, name: "基本设置" },
  { id: 2, name: "账号选择" },
  { id: 3, name: "行为配置" },
  { id: 4, name: "执行计划" },
]

const defaultAccountSource: TaskAccountSource = {
  type: 'pool',
  onlineOnly: true,
}

const defaultSchedule: TaskSchedule = {
  frequency: 'weekly',
  weekdays: [1, 2, 3, 4, 5],
  timeWindow: { start: '09:00', end: '18:00' },
  accountInterval: { min: 5, max: 15 },
}

const defaultErrorHandling: TaskErrorHandling = {
  onCaptcha: 'skip',
  onFailure: 'skip',
}

const defaultBehaviorConfig: GoogleNurturingConfig = {
  keywords: [],
  intensity: 'medium',
  params: googleNurturingPresets.medium,
}

export default function GoogleNurturingCreatePage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)

  // Step 1: Basic Info
  const [taskName, setTaskName] = useState("")
  const [taskDescription, setTaskDescription] = useState("")

  // Step 2: Account Selection
  const [accountSource, setAccountSource] = useState<TaskAccountSource>(defaultAccountSource)
  const [executionOrder, setExecutionOrder] = useState<ExecutionOrder>('sequential')

  // Step 3: Behavior Config
  const [behaviorConfig, setBehaviorConfig] = useState<GoogleNurturingConfig>(defaultBehaviorConfig)
  const [errorHandling, setErrorHandling] = useState<TaskErrorHandling>(defaultErrorHandling)

  // Step 4: Schedule
  const [schedule, setSchedule] = useState<TaskSchedule>(defaultSchedule)

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return taskName.trim().length > 0
      case 2:
        return accountSource.type === 'pool'
          ? !!accountSource.poolId
          : (accountSource.accountIds?.length || 0) > 0
      case 3:
        return behaviorConfig.keywords.length > 0
      case 4:
        return true
      default:
        return false
    }
  }

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep((s) => s + 1)
    } else {
      // Submit task
      console.log({
        taskName,
        taskDescription,
        accountSource,
        executionOrder,
        behaviorConfig,
        errorHandling,
        schedule,
      })
      router.push("/tasks")
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((s) => s - 1)
    }
  }

  const selectedPool = mockPools.find((p) => p.id === accountSource.poolId)

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/tasks">
            <ChevronLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Google 搜索养号</h1>
          <p className="text-muted-foreground">创建新的 Google 搜索养号任务</p>
        </div>
      </div>

      {/* Steps */}
      <StepNav steps={steps} currentStep={currentStep} />

      <Separator />

      {/* Step Content */}
      <div className="min-h-[400px]">
        {/* Step 1: Basic Info */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="taskName">任务名称 *</Label>
              <Input
                id="taskName"
                placeholder="例如：每日Google养号-主力号池"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="taskDescription">任务描述</Label>
              <Textarea
                id="taskDescription"
                placeholder="可选的描述信息..."
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Step 2: Account Selection */}
        {currentStep === 2 && (
          <AccountSelector
            value={accountSource}
            onChange={setAccountSource}
            executionOrder={executionOrder}
            onExecutionOrderChange={setExecutionOrder}
            platformFilter="google"
          />
        )}

        {/* Step 3: Behavior Config */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <GoogleNurturingConfigComponent
              value={behaviorConfig}
              onChange={setBehaviorConfig}
            />
            <Separator />
            <ErrorHandlingConfig
              value={errorHandling}
              onChange={setErrorHandling}
            />
          </div>
        )}

        {/* Step 4: Schedule */}
        {currentStep === 4 && (
          <ScheduleConfig value={schedule} onChange={setSchedule} />
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between border-t pt-4">
        <Button variant="outline" onClick={handleBack} disabled={currentStep === 1}>
          <ChevronLeft className="mr-2 h-4 w-4" />
          上一步
        </Button>
        <Button onClick={handleNext} disabled={!canProceed()}>
          {currentStep === 4 ? (
            <>
              <Check className="mr-2 h-4 w-4" />
              创建任务
            </>
          ) : (
            <>
              下一步
              <ChevronRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
```

**Step 2: 验证页面正常工作**

Run: `npm run dev`
访问: `http://localhost:3000/tasks/create/google-nurturing`
Expected: 显示 4 步创建流程

**Step 3: Commit**

```bash
git add app/(dashboard)/tasks/create/google-nurturing/page.tsx
git commit -m "feat(tasks): add Google nurturing task creation page"
```

---

## Phase 5: Facebook 养号任务创建页

### Task 11: 创建 Facebook 养号行为配置组件

**Files:**
- Create: `components/task/fb-nurturing-config.tsx`

**Step 1: 创建 Facebook 养号行为配置组件**

```typescript
"use client"

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"
import { fbNurturingPresets } from "@/lib/mock/data"
import type { FBNurturingConfig, NurturingIntensity, FBActionConfig } from "@/types"

interface FBNurturingConfigProps {
  value: FBNurturingConfig
  onChange: (value: FBNurturingConfig) => void
}

const intensityLabels: Record<Exclude<NurturingIntensity, 'custom'>, { label: string; time: string }> = {
  light: { label: "轻度", time: "5-10分钟" },
  medium: { label: "中度", time: "15-30分钟" },
  heavy: { label: "重度", time: "30-60分钟" },
}

const actionLabels: Record<string, string> = {
  readNotification: "阅读通知",
  surfNewsFeed: "浏览动态",
  surfStory: "浏览Story",
  likePost: "点赞帖子",
  commentPost: "评论帖子",
  watchVideo: "观看视频",
  addFriend: "添加好友",
  acceptFriendRequest: "接受好友请求",
  likeFriendPost: "点赞好友帖子",
  replyDM: "回复私信",
}

export function FBNurturingConfigComponent({ value, onChange }: FBNurturingConfigProps) {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  const handleIntensityChange = (intensity: NurturingIntensity) => {
    if (intensity === 'custom') {
      onChange({ ...value, intensity })
    } else {
      onChange({
        ...value,
        intensity,
        actions: fbNurturingPresets[intensity],
      })
    }
  }

  const handleActionToggle = (actionKey: string, enabled: boolean) => {
    onChange({
      ...value,
      intensity: 'custom',
      actions: {
        ...value.actions,
        [actionKey]: typeof value.actions[actionKey as keyof typeof value.actions] === 'boolean'
          ? enabled
          : { ...(value.actions[actionKey as keyof typeof value.actions] as FBActionConfig), enabled },
      },
    })
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label className="text-base font-medium">养号强度</Label>
        <div className="grid grid-cols-3 gap-3">
          {(['light', 'medium', 'heavy'] as const).map((intensity) => (
            <div
              key={intensity}
              className={cn(
                "flex flex-col items-center justify-center rounded-lg border p-4 cursor-pointer transition-colors",
                value.intensity === intensity
                  ? "border-primary bg-primary/5"
                  : "hover:border-primary/50"
              )}
              onClick={() => handleIntensityChange(intensity)}
            >
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "h-3 w-3 rounded-full border-2",
                    value.intensity === intensity
                      ? "border-primary bg-primary"
                      : "border-muted-foreground"
                  )}
                />
                <span className="font-medium">{intensityLabels[intensity].label}</span>
              </div>
              <span className="text-sm text-muted-foreground mt-1">
                {intensityLabels[intensity].time}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Collapsible open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" className="w-full justify-center">
            查看行为配置
            {isDetailsOpen ? (
              <ChevronUp className="ml-2 h-4 w-4" />
            ) : (
              <ChevronDown className="ml-2 h-4 w-4" />
            )}
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="space-y-3 rounded-lg border p-4 mt-2">
            {Object.entries(actionLabels).map(([key, label]) => {
              const actionValue = value.actions[key as keyof typeof value.actions]
              const isEnabled = typeof actionValue === 'boolean' ? actionValue : (actionValue as FBActionConfig).enabled
              return (
                <div key={key} className="flex items-center justify-between">
                  <Label className="font-normal">{label}</Label>
                  <Switch
                    checked={isEnabled}
                    onCheckedChange={(checked) => handleActionToggle(key, checked)}
                  />
                </div>
              )
            })}
            <p className="text-sm text-muted-foreground pt-2">
              ℹ️ 修改配置后将切换为"自定义"模式
            </p>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
```

**Step 2: 验证组件无错误**

Run: `npx tsc --noEmit`
Expected: 无错误输出

**Step 3: Commit**

```bash
git add components/task/fb-nurturing-config.tsx
git commit -m "feat(components): add FBNurturingConfig component"
```

---

### Task 12: 创建 Facebook 养号任务创建页面

**Files:**
- Create: `app/(dashboard)/tasks/create/facebook-nurturing/page.tsx`

**Step 1: 创建页面文件**

复制 `google-nurturing/page.tsx` 并修改：
- 标题改为 "Facebook 养号"
- 使用 `FBNurturingConfigComponent` 替换 `GoogleNurturingConfigComponent`
- 移除关键词输入（FB养号不需要关键词）
- `platformFilter` 改为 `"facebook"`

关键修改点：

```typescript
// 导入
import { FBNurturingConfigComponent } from "@/components/task/fb-nurturing-config"
import { fbNurturingPresets } from "@/lib/mock/data"
import type { FBNurturingConfig } from "@/types"

// 默认配置
const defaultBehaviorConfig: FBNurturingConfig = {
  intensity: 'medium',
  actions: fbNurturingPresets.medium,
}

// Step 3 内容
{currentStep === 3 && (
  <div className="space-y-6">
    <FBNurturingConfigComponent
      value={behaviorConfig}
      onChange={setBehaviorConfig}
    />
    <Separator />
    <ErrorHandlingConfig
      value={errorHandling}
      onChange={setErrorHandling}
    />
  </div>
)}

// canProceed 修改 - Step 3 不再需要关键词验证
case 3:
  return true
```

**Step 2: 验证页面正常工作**

Run: `npm run dev`
访问: `http://localhost:3000/tasks/create/facebook-nurturing`
Expected: 显示 4 步创建流程

**Step 3: Commit**

```bash
git add app/(dashboard)/tasks/create/facebook-nurturing/page.tsx
git commit -m "feat(tasks): add Facebook nurturing task creation page"
```

---

## Phase 6: Facebook 营销任务创建页

### Task 13: 创建营销配置组件

**Files:**
- Create: `components/task/fb-marketing-config.tsx`

**Step 1: 创建营销配置组件**

```typescript
"use client"

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { mockAssetLibraries } from "@/lib/mock/data"
import type { FBMarketingConfig } from "@/types"

interface FBMarketingConfigProps {
  value: FBMarketingConfig['viralPost']
  onChange: (value: FBMarketingConfig['viralPost']) => void
}

export function FBMarketingConfigComponent({ value, onChange }: FBMarketingConfigProps) {
  const handlePublicGroupsChange = (text: string) => {
    const groups = text.split('\n').filter((g) => g.trim())
    onChange({ ...value, publicGroups: groups })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Label className="text-base font-medium">启用病毒式发帖</Label>
          <p className="text-sm text-muted-foreground">在公开群组中发布营销内容</p>
        </div>
        <Switch
          checked={value.enabled}
          onCheckedChange={(enabled) => onChange({ ...value, enabled })}
        />
      </div>

      {value.enabled && (
        <>
          <div className="space-y-3">
            <Label>每日发帖数量</Label>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min={1}
                value={value.count.min}
                onChange={(e) => onChange({
                  ...value,
                  count: { ...value.count, min: parseInt(e.target.value, 10) || 1 }
                })}
                className="w-20"
              />
              <span>-</span>
              <Input
                type="number"
                min={1}
                value={value.count.max}
                onChange={(e) => onChange({
                  ...value,
                  count: { ...value.count, max: parseInt(e.target.value, 10) || 1 }
                })}
                className="w-20"
              />
              <span className="text-sm text-muted-foreground">条/账号</span>
            </div>
          </div>

          <div className="space-y-3">
            <Label>目标公开群组</Label>
            <Textarea
              placeholder="每行一个群组链接或名称"
              className="min-h-[100px]"
              value={value.publicGroups.join('\n')}
              onChange={(e) => handlePublicGroupsChange(e.target.value)}
            />
            <p className="text-sm text-muted-foreground">
              已配置 {value.publicGroups.length} 个群组
            </p>
          </div>

          <div className="space-y-3">
            <Label>素材库</Label>
            <Select
              value={value.assetLibraryId}
              onValueChange={(id) => onChange({ ...value, assetLibraryId: id })}
            >
              <SelectTrigger>
                <SelectValue placeholder="选择素材库..." />
              </SelectTrigger>
              <SelectContent>
                {mockAssetLibraries
                  .filter((lib) => lib.type === 'image')
                  .map((lib) => (
                    <SelectItem key={lib.id} value={lib.id}>
                      {lib.name} ({lib.assets.length}个素材)
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>
        </>
      )}
    </div>
  )
}
```

**Step 2: 验证组件无错误**

Run: `npx tsc --noEmit`
Expected: 无错误输出

**Step 3: Commit**

```bash
git add components/task/fb-marketing-config.tsx
git commit -m "feat(components): add FBMarketingConfig component"
```

---

### Task 14: 创建 Facebook 营销任务创建页面

**Files:**
- Create: `app/(dashboard)/tasks/create/facebook-marketing/page.tsx`

**Step 1: 创建页面文件**

基于 `facebook-nurturing/page.tsx` 修改，增加第 4 步"营销配置"：

```typescript
const steps = [
  { id: 1, name: "基本设置" },
  { id: 2, name: "账号选择" },
  { id: 3, name: "养号配置" },
  { id: 4, name: "营销配置" },
  { id: 5, name: "执行计划" },
]

// 新增营销配置状态
const [marketingConfig, setMarketingConfig] = useState<FBMarketingConfig['viralPost']>({
  enabled: true,
  count: { min: 1, max: 3 },
  publicGroups: [],
  assetLibraryId: '',
})

// Step 4 内容
{currentStep === 4 && (
  <FBMarketingConfigComponent
    value={marketingConfig}
    onChange={setMarketingConfig}
  />
)}

// canProceed 修改
case 4:
  return !marketingConfig.enabled || (
    marketingConfig.publicGroups.length > 0 &&
    marketingConfig.assetLibraryId !== ''
  )
```

**Step 2: 验证页面正常工作**

Run: `npm run dev`
访问: `http://localhost:3000/tasks/create/facebook-marketing`
Expected: 显示 5 步创建流程

**Step 3: Commit**

```bash
git add app/(dashboard)/tasks/create/facebook-marketing/page.tsx
git commit -m "feat(tasks): add Facebook marketing task creation page"
```

---

## Phase 7: 素材库模块

### Task 15: 创建素材库列表页

**Files:**
- Create: `app/(dashboard)/assets/page.tsx`

**Step 1: 创建素材库列表页**

```typescript
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Plus, Search, Image, FileText, Video, MoreHorizontal } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { mockAssetLibraries } from "@/lib/mock/data"
import type { AssetType } from "@/types"

const typeIcons: Record<AssetType, typeof Image> = {
  image: Image,
  video: Video,
  text: FileText,
}

const typeNames: Record<AssetType, string> = {
  image: "图片",
  video: "视频",
  text: "文案",
}

export default function AssetsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredLibraries = mockAssetLibraries.filter((lib) =>
    lib.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">素材库</h1>
          <p className="text-muted-foreground">管理营销素材</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          新建素材库
        </Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="搜索素材库..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>名称</TableHead>
              <TableHead>类型</TableHead>
              <TableHead>素材数</TableHead>
              <TableHead>使用中</TableHead>
              <TableHead>更新时间</TableHead>
              <TableHead className="w-16"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLibraries.map((lib) => {
              const Icon = typeIcons[lib.type]
              return (
                <TableRow key={lib.id}>
                  <TableCell>
                    <Link href={`/assets/${lib.id}`} className="font-medium hover:underline">
                      {lib.name}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      {typeNames[lib.type]}
                    </div>
                  </TableCell>
                  <TableCell>{lib.assets.length}</TableCell>
                  <TableCell>
                    {lib.usedByTasks > 0 ? (
                      <Badge variant="secondary">{lib.usedByTasks} 个任务</Badge>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(lib.updatedAt).toLocaleDateString("zh-CN")}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>编辑</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">删除</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
```

**Step 2: 验证页面正常工作**

Run: `npm run dev`
访问: `http://localhost:3000/assets`
Expected: 显示素材库列表

**Step 3: Commit**

```bash
git add app/(dashboard)/assets/page.tsx
git commit -m "feat(assets): add asset library list page"
```

---

### Task 16: 创建素材库详情页

**Files:**
- Create: `app/(dashboard)/assets/[id]/page.tsx`

**Step 1: 创建素材库详情页**

显示素材库中的所有素材，支持上传新素材和删除素材。

关键功能：
- 显示素材库基本信息
- 网格展示素材（图片预览/文案内容）
- 上传新素材按钮
- 批量选择和删除

```typescript
// 核心结构
export default function AssetDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const library = mockAssetLibraries.find((lib) => lib.id === id)

  return (
    <div className="space-y-6">
      {/* Header with back button and library name */}
      {/* Stats: asset count, type, last updated */}
      {/* Upload button */}
      {/* Asset grid with selection */}
      {/* Batch delete button */}
    </div>
  )
}
```

**Step 2: 验证页面正常工作**

Run: `npm run dev`
访问: `http://localhost:3000/assets/1`
Expected: 显示素材库详情

**Step 3: Commit**

```bash
git add app/(dashboard)/assets/[id]/page.tsx
git commit -m "feat(assets): add asset library detail page"
```

---

### Task 17: 更新导航添加素材库入口

**Files:**
- Modify: `components/layout/sidebar.tsx`

**Step 1: 在资源管理分组中添加素材库**

```typescript
// 在 navGroups 的 "资源管理" 分组中添加
{
  title: "素材库",
  href: "/assets",
  icon: Image,
}
```

**Step 2: 验证导航正常工作**

Run: `npm run dev`
Expected: 侧边栏显示素材库入口

**Step 3: Commit**

```bash
git add components/layout/sidebar.tsx
git commit -m "feat(nav): add asset library to sidebar navigation"
```

---

## 执行选择

**计划完成，共 17 个任务，分 7 个阶段：**

| Phase | 任务数 | 内容 |
|-------|--------|------|
| 1 | 2 | 基础设施（类型、Mock数据） |
| 2 | 4 | 通用组件（StepNav、AccountSelector、ScheduleConfig、ErrorHandling） |
| 3 | 2 | 场景选择弹窗 |
| 4 | 2 | Google 搜索养号任务 |
| 5 | 2 | Facebook 养号任务 |
| 6 | 2 | Facebook 营销任务 |
| 7 | 3 | 素材库模块 |

**两种执行方式：**

1. **Subagent-Driven（当前会话）** - 每个任务分配一个子代理，任务间进行 code review，快速迭代

2. **Parallel Session（新会话）** - 在新会话中使用 executing-plans skill，批量执行带检查点

**请选择执行方式。**
