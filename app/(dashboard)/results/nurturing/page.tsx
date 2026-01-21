"use client"

import { useState } from "react"
import Link from "next/link"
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
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  XCircle,
  Eye,
  Heart,
  MessageCircle,
  Share,
  UserPlus,
} from "lucide-react"
import { mockNurturingLogs, mockAccounts, platformNames } from "@/lib/mock/data"

const resultsTabs = [
  { name: "采集结果", href: "/results/collection" },
  { name: "群发记录", href: "/results/broadcast" },
  { name: "养号日志", href: "/results/nurturing" },
]

const actionNames = {
  browse: "浏览",
  like: "点赞",
  comment: "评论",
  post: "发布",
  follow: "关注",
}

const actionIcons = {
  browse: Eye,
  like: Heart,
  comment: MessageCircle,
  post: Share,
  follow: UserPlus,
}

export default function NurturingResultsPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")
  const [accountFilter, setAccountFilter] = useState<string>("all")
  const [actionFilter, setActionFilter] = useState<string>("all")

  const pageSize = 20

  const filteredLogs = mockNurturingLogs.filter((log) => {
    if (accountFilter !== "all" && log.accountId !== accountFilter) return false
    if (actionFilter !== "all" && log.action !== actionFilter) return false
    if (searchQuery && !log.accountName.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const totalPages = Math.ceil(filteredLogs.length / pageSize)
  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  // Count by action
  const actionCounts = {
    browse: mockNurturingLogs.filter((l) => l.action === "browse").length,
    like: mockNurturingLogs.filter((l) => l.action === "like").length,
    comment: mockNurturingLogs.filter((l) => l.action === "comment").length,
    post: mockNurturingLogs.filter((l) => l.action === "post").length,
    follow: mockNurturingLogs.filter((l) => l.action === "follow").length,
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">结果查看</h1>
        <p className="text-muted-foreground">查看和导出任务执行结果</p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="nurturing">
        <TabsList>
          {resultsTabs.map((tab) => (
            <TabsTrigger key={tab.href} value={tab.href.split("/").pop()!} asChild>
              <Link href={tab.href}>{tab.name}</Link>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <Select value={accountFilter} onValueChange={setAccountFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="选择账号" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部账号</SelectItem>
            {mockAccounts.slice(0, 10).map((account) => (
              <SelectItem key={account.id} value={account.id}>{account.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select>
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
        <Select value={actionFilter} onValueChange={setActionFilter}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="操作类型" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部操作</SelectItem>
            {Object.entries(actionNames).map(([key, value]) => (
              <SelectItem key={key} value={key}>{value}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="时间范围" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">今日</SelectItem>
            <SelectItem value="week">本周</SelectItem>
            <SelectItem value="month">本月</SelectItem>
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

      {/* Stats */}
      <div className="flex gap-4 text-sm">
        <Card className="flex-1">
          <CardContent className="flex items-center justify-center gap-2 pt-4">
            <Eye className="h-4 w-4 text-muted-foreground" />
            <span>浏览: {actionCounts.browse}</span>
          </CardContent>
        </Card>
        <Card className="flex-1">
          <CardContent className="flex items-center justify-center gap-2 pt-4">
            <Heart className="h-4 w-4 text-red-500" />
            <span>点赞: {actionCounts.like}</span>
          </CardContent>
        </Card>
        <Card className="flex-1">
          <CardContent className="flex items-center justify-center gap-2 pt-4">
            <MessageCircle className="h-4 w-4 text-blue-500" />
            <span>评论: {actionCounts.comment}</span>
          </CardContent>
        </Card>
        <Card className="flex-1">
          <CardContent className="flex items-center justify-center gap-2 pt-4">
            <Share className="h-4 w-4 text-green-500" />
            <span>发布: {actionCounts.post}</span>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>时间</TableHead>
              <TableHead>账号</TableHead>
              <TableHead>平台</TableHead>
              <TableHead>操作</TableHead>
              <TableHead>目标</TableHead>
              <TableHead>状态</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedLogs.map((log) => {
              const ActionIcon = actionIcons[log.action]
              return (
                <TableRow key={log.id}>
                  <TableCell className="text-muted-foreground">
                    {new Date(log.timestamp).toLocaleString("zh-CN")}
                  </TableCell>
                  <TableCell className="font-medium">{log.accountName}</TableCell>
                  <TableCell>{platformNames[log.platform]}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <ActionIcon className="h-4 w-4" />
                      <span>{actionNames[log.action]}</span>
                    </div>
                  </TableCell>
                  <TableCell>{log.target}</TableCell>
                  <TableCell>
                    {log.status === "success" ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-500" />
                    )}
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          共 {filteredLogs.length} 条日志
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
  )
}
