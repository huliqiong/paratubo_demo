"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, MoreHorizontal, Settings, Copy, Trash2, ShoppingCart } from "lucide-react"
import { mockPools } from "@/lib/mock/data"

const strategyNames = {
  round_robin: "轮询均衡",
  priority_available: "优先可用",
  smart_match: "智能匹配",
  custom: "自定义规则",
}

const poolIcons = ["🏊", "📦", "📨", "🎯", "⚡", "🔥"]

export default function PoolsPage() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredPools = mockPools.filter((pool) =>
    pool.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">我的号池</h1>
          <p className="text-muted-foreground">管理和配置您的账号号池</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                创建号池
              </Button>
            </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>创建号池</DialogTitle>
              <DialogDescription>创建一个新的号池来管理账号</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">号池名称 *</Label>
                <Input id="name" placeholder="例如：养号池" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">描述</Label>
                <Textarea id="description" placeholder="可选的描述信息" />
              </div>
              <div className="space-y-2">
                <Label>调度策略 *</Label>
                <RadioGroup defaultValue="round_robin" className="space-y-2">
                  <div className="flex items-start space-x-2">
                    <RadioGroupItem value="round_robin" id="round_robin" className="mt-1" />
                    <div>
                      <Label htmlFor="round_robin" className="font-normal">轮询均衡</Label>
                      <p className="text-xs text-muted-foreground">每个账号使用次数尽量平均</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <RadioGroupItem value="priority_available" id="priority_available" className="mt-1" />
                    <div>
                      <Label htmlFor="priority_available" className="font-normal">优先可用</Label>
                      <p className="text-xs text-muted-foreground">空闲账号优先使用，追求速度</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <RadioGroupItem value="smart_match" id="smart_match" className="mt-1" />
                    <div>
                      <Label htmlFor="smart_match" className="font-normal">智能匹配</Label>
                      <p className="text-xs text-muted-foreground">根据成功率和质量分配</p>
                    </div>
                  </div>
                </RadioGroup>
              </div>
              <details className="rounded-lg border p-3">
                <summary className="cursor-pointer text-sm font-medium">高级配置</summary>
                <div className="mt-4 grid gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="concurrency">并发上限</Label>
                      <Input id="concurrency" type="number" defaultValue="10" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="interval">单号最小间隔 (秒)</Label>
                      <Input id="interval" type="number" defaultValue="30" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="cooldown">冷却时间 (分钟)</Label>
                      <Input id="cooldown" type="number" defaultValue="5" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dailyLimit">单号每日上限</Label>
                      <Input id="dailyLimit" type="number" defaultValue="100" />
                    </div>
                  </div>
                </div>
              </details>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                取消
              </Button>
              <Button onClick={() => setIsCreateDialogOpen(false)}>确定创建</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Button variant="outline" asChild>
          <Link href="/marketplace/pools">
            <ShoppingCart className="mr-2 h-4 w-4" />
            租用号池
          </Link>
        </Button>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="搜索号池名称"
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Pool Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredPools.map((pool, index) => (
          <Card key={pool.id}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{poolIcons[index % poolIcons.length]}</span>
                  <CardTitle className="text-lg">{pool.name}</CardTitle>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Settings className="mr-2 h-4 w-4" />
                      编辑配置
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Copy className="mr-2 h-4 w-4" />
                      复制配置
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      删除号池
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <CardDescription>{pool.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">账号数</span>
                <span className="font-medium">{pool.accountCount} 个</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">状态</span>
                <div className="flex items-center gap-2">
                  <Badge variant="success">{pool.onlineCount} 在线</Badge>
                  {pool.errorCount > 0 && (
                    <Badge variant="warning">{pool.errorCount} 异常</Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">调度策略</span>
                <span>{strategyNames[pool.strategy]}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">今日任务</span>
                <span className="font-medium">{pool.todayTasks.toLocaleString()}</span>
              </div>
            </CardContent>
            <CardFooter className="flex gap-2">
              <Button variant="outline" className="flex-1" asChild>
                <Link href={`/pools/${pool.id}`}>管理</Link>
              </Button>
              <Button variant="outline" className="flex-1">编辑</Button>
            </CardFooter>
          </Card>
        ))}

        {/* Create New Pool Card */}
        <Card
          className="cursor-pointer border-dashed transition-colors hover:border-primary"
          onClick={() => setIsCreateDialogOpen(true)}
        >
          <CardContent className="flex h-full min-h-[200px] flex-col items-center justify-center">
            <Plus className="h-8 w-8 text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">创建新号池</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
