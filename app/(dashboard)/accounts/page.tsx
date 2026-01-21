"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Plus,
  Upload,
  Search,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
} from "lucide-react"
import Link from "next/link"
import { mockAccounts, platformNames, statusNames, mockPools } from "@/lib/mock/data"
import type { Account, Platform, AccountStatus } from "@/types"

export default function AccountsPage() {
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>([])
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null)
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [platformFilter, setPlatformFilter] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const pageSize = 10

  // Filter accounts
  const filteredAccounts = mockAccounts.filter((account) => {
    if (statusFilter !== "all" && account.status !== statusFilter) return false
    if (platformFilter !== "all" && account.platform !== platformFilter) return false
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

  const openAccountDetail = (account: Account) => {
    setSelectedAccount(account)
    setIsSheetOpen(true)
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

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">我的账号</h1>
          <p className="text-muted-foreground">管理您的社交媒体账号</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                添加账号
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>添加账号</DialogTitle>
                <DialogDescription>添加新的社交媒体账号到平台</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label>选择平台</Label>
                  <div className="grid grid-cols-4 gap-2">
                    {(["facebook", "instagram", "google", "telegram", "twitter", "tiktok", "linkedin", "discord"] as Platform[]).map((platform) => (
                      <Button key={platform} variant="outline" className="h-16 flex-col gap-1">
                        <span className="text-lg">{platform === "facebook" ? "📘" : platform === "instagram" ? "📷" : platform === "google" ? "🔍" : platform === "telegram" ? "✈️" : platform === "twitter" ? "🐦" : platform === "tiktok" ? "🎵" : platform === "linkedin" ? "💼" : "🎮"}</span>
                        <span className="text-xs">{platformNames[platform]}</span>
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">账号名称</Label>
                  <Input id="name" placeholder="用于识别的名称" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">备注</Label>
                  <Textarea id="notes" placeholder="可选的备注信息" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  取消
                </Button>
                <Button onClick={() => setIsAddDialogOpen(false)}>下一步：登录账号</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            批量导入
          </Button>
          <Button variant="outline" asChild>
            <Link href="/marketplace/accounts">
              <ShoppingCart className="mr-2 h-4 w-4" />
              购买账号
            </Link>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" disabled={selectedAccounts.length === 0}>
                批量操作
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>加入号池</DropdownMenuItem>
              <DropdownMenuItem>移出号池</DropdownMenuItem>
              <DropdownMenuItem>分配给成员</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">批量删除</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <Select value={platformFilter} onValueChange={setPlatformFilter}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="平台" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部平台</SelectItem>
            {Object.entries(platformNames).map(([key, value]) => (
              <SelectItem key={key} value={key}>{value}</SelectItem>
            ))}
          </SelectContent>
        </Select>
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
        <Select>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="号池" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部号池</SelectItem>
            {mockPools.map((pool) => (
              <SelectItem key={pool.id} value={pool.id}>{pool.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="搜索账号名称/备注"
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
              <TableHead>号池</TableHead>
              <TableHead>最近使用</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedAccounts.map((account) => (
              <TableRow
                key={account.id}
                className="cursor-pointer"
                onClick={() => openAccountDetail(account)}
              >
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <Checkbox
                    checked={selectedAccounts.includes(account.id)}
                    onCheckedChange={() => toggleSelect(account.id)}
                  />
                </TableCell>
                <TableCell className="font-medium">{account.name}</TableCell>
                <TableCell>{platformNames[account.platform]}</TableCell>
                <TableCell>{getStatusBadge(account.status)}</TableCell>
                <TableCell>
                  {account.pools.length > 0 ? account.pools.join(", ") : "-"}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(account.lastUsed).toLocaleString("zh-CN")}
                </TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => openAccountDetail(account)}>
                        查看详情
                      </DropdownMenuItem>
                      <DropdownMenuItem>编辑备注</DropdownMenuItem>
                      <DropdownMenuItem>加入/移出号池</DropdownMenuItem>
                      <DropdownMenuItem>重新登录</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">删除</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          共 {filteredAccounts.length} 个账号，已选择 {selectedAccounts.length} 个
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
            {currentPage} / {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Account Detail Sheet */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className="w-[400px] sm:w-[540px]">
          {selectedAccount && (
            <>
              <SheetHeader>
                <SheetTitle>{selectedAccount.name}</SheetTitle>
                <SheetDescription>
                  {platformNames[selectedAccount.platform]}
                </SheetDescription>
                <div className="pt-2">
                  {getStatusBadge(selectedAccount.status)}
                </div>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                {/* Basic Info */}
                <div className="space-y-3">
                  <h4 className="text-sm font-medium">基本信息</h4>
                  <div className="grid gap-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">添加时间</span>
                      <span>{selectedAccount.createdAt}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">所属号池</span>
                      <span>{selectedAccount.pools.join(", ") || "-"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">分配给</span>
                      <span>{selectedAccount.assignedTo.join(", ") || "-"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">备注</span>
                      <span>{selectedAccount.notes || "-"}</span>
                    </div>
                  </div>
                </div>

                {/* Usage Stats */}
                <div className="space-y-3">
                  <h4 className="text-sm font-medium">使用统计</h4>
                  <div className="grid gap-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">今日任务</span>
                      <span>{selectedAccount.todayTasks} 次</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">成功率</span>
                      <span>{selectedAccount.successRate.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">累计任务</span>
                      <span>{selectedAccount.totalTasks.toLocaleString()} 次</span>
                    </div>
                  </div>
                </div>

                {/* Risk Control Records */}
                <div className="space-y-3">
                  <h4 className="text-sm font-medium">风控记录</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between rounded-lg border p-2">
                      <span>2025-01-15 需要验证</span>
                      <Badge variant="success">已恢复</Badge>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-2">
                      <span>2025-01-10 登录失效</span>
                      <Badge variant="success">已恢复</Badge>
                    </div>
                    <Button variant="link" className="h-auto p-0 text-xs">
                      查看全部记录
                    </Button>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">重新登录</Button>
                  <Button variant="outline" className="flex-1">编辑</Button>
                  <Button variant="destructive" className="flex-1">删除</Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
