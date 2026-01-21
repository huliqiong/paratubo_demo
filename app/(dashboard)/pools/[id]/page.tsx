"use client"

import { use, useState } from "react"
import Link from "next/link"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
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
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  Trash2,
  Settings,
} from "lucide-react"
import { mockPools, mockAccounts, platformNames, statusNames } from "@/lib/mock/data"
import type { AccountStatus } from "@/types"

const strategyNames = {
  round_robin: "轮询均衡",
  priority_available: "优先可用",
  smart_match: "智能匹配",
  custom: "自定义规则",
}

export default function PoolDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const pool = mockPools.find((p) => p.id === id) || mockPools[0]
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>([])
  const [isAddAccountDialogOpen, setIsAddAccountDialogOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")

  // Get accounts in this pool
  const poolAccounts = mockAccounts.filter((a) => a.pools.includes(pool.name))
  const pageSize = 10

  const filteredAccounts = poolAccounts.filter((account) => {
    if (statusFilter !== "all" && account.status !== statusFilter) return false
    if (searchQuery && !account.name.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const totalPages = Math.ceil(filteredAccounts.length / pageSize)
  const paginatedAccounts = filteredAccounts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  const toggleSelectAll = () => {
    if (selectedAccounts.length === paginatedAccounts.length) {
      setSelectedAccounts([])
    } else {
      setSelectedAccounts(paginatedAccounts.map((a) => a.id))
    }
  }

  const toggleSelect = (id: string) => {
    setSelectedAccounts((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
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
        return <Badge variant="error">被限制</Badge>
    }
  }

  // Available accounts (not in this pool)
  const availableAccounts = mockAccounts.filter((a) => !a.pools.includes(pool.name))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/pools">
              <ChevronLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{pool.name}</h1>
            <p className="text-muted-foreground">{pool.description}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            编辑
          </Button>
          <Button variant="destructive">删除</Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">基本信息</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <dt className="text-muted-foreground">账号数</dt>
                <dd className="font-medium">{pool.accountCount}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">在线率</dt>
                <dd className="font-medium">
                  {((pool.onlineCount / pool.accountCount) * 100).toFixed(1)}%
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">异常数</dt>
                <dd className="font-medium text-yellow-600">{pool.errorCount}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">今日任务</dt>
                <dd className="font-medium">{pool.todayTasks.toLocaleString()}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">调度配置</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <dt className="text-muted-foreground">策略</dt>
                <dd className="font-medium">{strategyNames[pool.strategy]}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">并发上限</dt>
                <dd className="font-medium">{pool.maxConcurrency}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">单号间隔</dt>
                <dd className="font-medium">{pool.minInterval}秒</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">冷却时间</dt>
                <dd className="font-medium">{pool.cooldownMinutes}分钟</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>

      {/* Account List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">号池账号</h2>
          <div className="flex gap-2">
            <Dialog open={isAddAccountDialogOpen} onOpenChange={setIsAddAccountDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  添加账号
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle>添加账号到号池</DialogTitle>
                  <DialogDescription>选择要添加到 {pool.name} 的账号</DialogDescription>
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
                      {availableAccounts.slice(0, 10).map((account) => (
                        <TableRow key={account.id}>
                          <TableCell>
                            <Checkbox />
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
                  <Button variant="outline" onClick={() => setIsAddAccountDialogOpen(false)}>
                    取消
                  </Button>
                  <Button onClick={() => setIsAddAccountDialogOpen(false)}>确认添加</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Button
              variant="outline"
              disabled={selectedAccounts.length === 0}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              批量移除
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="状态" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部状态</SelectItem>
              {Object.entries(statusNames).map(([key, value]) => (
                <SelectItem key={key} value={key}>{value}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="搜索账号名称"
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedAccounts.length === paginatedAccounts.length && paginatedAccounts.length > 0}
                    onCheckedChange={toggleSelectAll}
                  />
                </TableHead>
                <TableHead>账号名称</TableHead>
                <TableHead>平台</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>今日任务</TableHead>
                <TableHead>成功率</TableHead>
                <TableHead className="w-20">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedAccounts.map((account) => (
                <TableRow key={account.id}>
                  <TableCell>
                    <Checkbox
                      checked={selectedAccounts.includes(account.id)}
                      onCheckedChange={() => toggleSelect(account.id)}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{account.name}</TableCell>
                  <TableCell>{platformNames[account.platform]}</TableCell>
                  <TableCell>{getStatusBadge(account.status)}</TableCell>
                  <TableCell>{account.todayTasks}</TableCell>
                  <TableCell>{account.successRate.toFixed(1)}%</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" className="text-destructive">
                      移除
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            共 {filteredAccounts.length} 个账号
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm">
              {currentPage} / {totalPages || 1}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage((p) => p + 1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
