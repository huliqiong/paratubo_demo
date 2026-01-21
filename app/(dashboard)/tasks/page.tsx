"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Plus,
  Search,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Clock,
  XCircle,
  AlertTriangle,
  Loader2,
} from "lucide-react"
import { mockTasks, mockPools } from "@/lib/mock/data"
import { ScenarioSelector } from "@/components/task/scenario-selector"
import type { Task, TaskStatus } from "@/types"

const taskTypeNames = {
  nurturing: "养号",
  collection: "采集",
  broadcast: "群发",
}

export default function TasksPage() {
  const router = useRouter()
  const [currentPage, setCurrentPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [isScenarioSelectorOpen, setIsScenarioSelectorOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const pageSize = 10

  // Filter tasks
  const filteredTasks = mockTasks.filter((task) => {
    if (statusFilter !== "all" && task.status !== statusFilter) return false
    if (typeFilter !== "all" && task.type !== typeFilter) return false
    if (searchQuery && !task.name.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const totalPages = Math.ceil(filteredTasks.length / pageSize)
  const paginatedTasks = filteredTasks.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "running":
        return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" />
      case "partial":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "pending":
        return <Clock className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getStatusBadge = (status: TaskStatus) => {
    switch (status) {
      case "completed":
        return <Badge variant="success">完成</Badge>
      case "running":
        return <Badge variant="default">执行中</Badge>
      case "failed":
        return <Badge variant="destructive">失败</Badge>
      case "partial":
        return <Badge variant="warning">部分失败</Badge>
      case "pending":
        return <Badge variant="secondary">排队中</Badge>
    }
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">任务中心</h1>
          <p className="text-muted-foreground">管理和监控您的自动化任务</p>
        </div>
        <Button onClick={() => setIsScenarioSelectorOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          创建任务
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={statusFilter} onValueChange={setStatusFilter}>
        <TabsList>
          <TabsTrigger value="all">全部任务</TabsTrigger>
          <TabsTrigger value="running">进行中</TabsTrigger>
          <TabsTrigger value="completed">已完成</TabsTrigger>
          <TabsTrigger value="failed">失败</TabsTrigger>
          <TabsTrigger value="pending">排队中</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="场景" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部场景</SelectItem>
            <SelectItem value="nurturing">养号</SelectItem>
            <SelectItem value="collection">采集</SelectItem>
            <SelectItem value="broadcast">群发</SelectItem>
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
            placeholder="搜索任务名称"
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
              <TableHead>任务名称</TableHead>
              <TableHead>场景</TableHead>
              <TableHead>号池</TableHead>
              <TableHead>进度</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>创建时间</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedTasks.map((task) => (
              <TableRow
                key={task.id}
                className="cursor-pointer"
                onClick={() => router.push(`/tasks/${task.id}`)}
              >
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(task.status)}
                    {task.name}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{taskTypeNames[task.type]}</Badge>
                </TableCell>
                <TableCell>{task.poolName}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Progress
                      value={(task.progress / task.total) * 100}
                      className="h-2 w-20"
                    />
                    <span className="text-sm text-muted-foreground">
                      {task.progress}/{task.total}
                    </span>
                  </div>
                </TableCell>
                <TableCell>{getStatusBadge(task.status)}</TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(task.createdAt).toLocaleString("zh-CN")}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          共 {filteredTasks.length} 个任务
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

      {/* Scenario Selector */}
      <ScenarioSelector
        open={isScenarioSelectorOpen}
        onOpenChange={setIsScenarioSelectorOpen}
      />
    </div>
  )
}
