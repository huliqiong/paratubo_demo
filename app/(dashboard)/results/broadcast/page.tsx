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
  Download,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  CheckCircle,
  XCircle,
} from "lucide-react"
import { mockBroadcastRecords, mockTasks, platformNames } from "@/lib/mock/data"

const resultsTabs = [
  { name: "采集结果", href: "/results/collection" },
  { name: "群发记录", href: "/results/broadcast" },
  { name: "养号日志", href: "/results/nurturing" },
]

export default function BroadcastResultsPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")
  const [taskFilter, setTaskFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const pageSize = 20
  const broadcastTasks = mockTasks.filter((t) => t.type === "broadcast")

  const filteredResults = mockBroadcastRecords.filter((result) => {
    if (taskFilter !== "all" && result.taskId !== taskFilter) return false
    if (statusFilter !== "all" && result.status !== statusFilter) return false
    if (searchQuery && !result.recipient.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const totalPages = Math.ceil(filteredResults.length / pageSize)
  const paginatedResults = filteredResults.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  const successCount = filteredResults.filter((r) => r.status === "success").length
  const failedCount = filteredResults.filter((r) => r.status === "failed").length

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">结果查看</h1>
        <p className="text-muted-foreground">查看和导出任务执行结果</p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="broadcast">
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
        <Select value={taskFilter} onValueChange={setTaskFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="选择任务" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部任务</SelectItem>
            {broadcastTasks.map((task) => (
              <SelectItem key={task.id} value={task.id}>{task.name}</SelectItem>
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
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="状态" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部状态</SelectItem>
            <SelectItem value="success">成功</SelectItem>
            <SelectItem value="failed">失败</SelectItem>
          </SelectContent>
        </Select>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="搜索接收者"
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-4">
            <div className="text-center">
              <p className="text-2xl font-bold">{filteredResults.length}</p>
              <p className="text-sm text-muted-foreground">总发送</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{successCount}</p>
              <p className="text-sm text-muted-foreground">成功 ({((successCount / filteredResults.length) * 100).toFixed(1)}%)</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600">{failedCount}</p>
              <p className="text-sm text-muted-foreground">失败 ({((failedCount / filteredResults.length) * 100).toFixed(1)}%)</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-2">
        {failedCount > 0 && (
          <Button variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            重试失败
          </Button>
        )}
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          导出记录
        </Button>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>接收者</TableHead>
              <TableHead>平台</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>发送时间</TableHead>
              <TableHead>失败原因</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedResults.map((result) => (
              <TableRow key={result.id}>
                <TableCell className="font-medium">{result.recipient}</TableCell>
                <TableCell>{platformNames[result.platform]}</TableCell>
                <TableCell>
                  {result.status === "success" ? (
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>成功</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1">
                      <XCircle className="h-4 w-4 text-red-500" />
                      <span>失败</span>
                    </div>
                  )}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(result.sentAt).toLocaleString("zh-CN")}
                </TableCell>
                <TableCell className="text-red-600">{result.failReason || "-"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          共 {filteredResults.length} 条记录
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
