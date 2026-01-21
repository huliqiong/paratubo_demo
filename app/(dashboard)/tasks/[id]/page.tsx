"use client"

import { use } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  ChevronLeft,
  Pause,
  XCircle,
  CheckCircle,
  Clock,
  AlertTriangle,
  Loader2,
  RefreshCw,
} from "lucide-react"
import { mockTasks } from "@/lib/mock/data"
import type { TaskStatus } from "@/types"

const taskTypeNames = {
  nurturing: "养号",
  collection: "采集",
  broadcast: "群发",
}

// Mock subtasks
const mockSubtasks = Array.from({ length: 20 }, (_, i) => ({
  id: String(i + 1),
  keyword: `关键词${i + 1}`,
  status: i < 15 ? "completed" : i < 17 ? "running" : i < 18 ? "failed" : "pending",
  account: `google_acc_${String(i + 1).padStart(2, "0")}`,
  resultCount: i < 15 ? 10 : i < 17 ? Math.floor(Math.random() * 10) : 0,
  duration: i < 15 ? `${8 + Math.floor(Math.random() * 10)}秒` : i < 17 ? "-" : "-",
  error: i === 17 ? "验证码" : undefined,
}))

export default function TaskDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const task = mockTasks.find((t) => t.id === id) || mockTasks[0]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "running":
        return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" />
      case "pending":
        return <Clock className="h-4 w-4 text-muted-foreground" />
      default:
        return null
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

  const progressPercent = (task.progress / task.total) * 100
  const failedSubtasks = mockSubtasks.filter((s) => s.status === "failed")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/tasks">
              <ChevronLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{task.name}</h1>
            <p className="text-muted-foreground">
              {taskTypeNames[task.type]} · {task.poolName}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          {task.status === "running" && (
            <>
              <Button variant="outline">
                <Pause className="mr-2 h-4 w-4" />
                暂停
              </Button>
              <Button variant="destructive">
                <XCircle className="mr-2 h-4 w-4" />
                取消
              </Button>
            </>
          )}
          {(task.status === "completed" || task.status === "partial") && failedSubtasks.length > 0 && (
            <Button>
              <RefreshCw className="mr-2 h-4 w-4" />
              重试失败任务
            </Button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">执行进度</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold">{progressPercent.toFixed(0)}%</span>
                {getStatusBadge(task.status)}
              </div>
              <Progress value={progressPercent} className="h-2" />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>{task.progress}/{task.total} 完成</span>
                <span>成功: {task.success} 失败: {task.failed}</span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">任务信息</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <dt className="text-muted-foreground">场景</dt>
                <dd>{taskTypeNames[task.type]}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">号池</dt>
                <dd>{task.poolName}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">创建时间</dt>
                <dd>{new Date(task.createdAt).toLocaleString("zh-CN")}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">预计剩余</dt>
                <dd>{task.status === "running" ? "3分钟" : "-"}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="subtasks">
        <TabsList>
          <TabsTrigger value="subtasks">子任务列表</TabsTrigger>
          <TabsTrigger value="logs">执行日志</TabsTrigger>
          <TabsTrigger value="results">结果预览</TabsTrigger>
        </TabsList>

        <TabsContent value="subtasks" className="mt-4">
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>关键词</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>使用账号</TableHead>
                  <TableHead>结果数</TableHead>
                  <TableHead>耗时</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockSubtasks.map((subtask) => (
                  <TableRow key={subtask.id}>
                    <TableCell className="font-medium">{subtask.keyword}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(subtask.status)}
                        <span>
                          {subtask.status === "completed"
                            ? "完成"
                            : subtask.status === "running"
                            ? "执行中"
                            : subtask.status === "failed"
                            ? "失败"
                            : "排队中"}
                        </span>
                        {subtask.error && (
                          <span className="text-xs text-red-500">({subtask.error})</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>{subtask.account || "-"}</TableCell>
                    <TableCell>{subtask.resultCount}</TableCell>
                    <TableCell>{subtask.duration}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {failedSubtasks.length > 0 && (
            <div className="mt-4 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 p-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-red-500" />
                <span className="text-sm text-red-800">
                  {failedSubtasks.length} 个失败任务
                </span>
              </div>
              <Button size="sm" variant="outline">
                <RefreshCw className="mr-2 h-4 w-4" />
                重试失败任务
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="logs" className="mt-4">
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-2 font-mono text-sm">
                <div className="flex gap-2">
                  <span className="text-muted-foreground">09:00:00</span>
                  <Badge variant="outline" className="text-xs">INFO</Badge>
                  <span>任务开始执行，共 {task.total} 个子任务</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-muted-foreground">09:00:01</span>
                  <Badge variant="outline" className="text-xs">INFO</Badge>
                  <span>google_acc_01 开始执行：关键词1</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-muted-foreground">09:00:09</span>
                  <Badge variant="outline" className="text-xs">INFO</Badge>
                  <span>google_acc_01 完成执行，耗时 8秒，结果 10 条</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-muted-foreground">09:00:10</span>
                  <Badge variant="outline" className="text-xs text-yellow-600">WARN</Badge>
                  <span className="text-yellow-800">google_acc_03 遇到验证码，正在重试...</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-muted-foreground">09:00:15</span>
                  <Badge variant="outline" className="text-xs">INFO</Badge>
                  <span>google_acc_03 重试成功</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="results" className="mt-4">
          <Card>
            <CardContent className="pt-6">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>关键词</TableHead>
                      <TableHead>标题</TableHead>
                      <TableHead>链接</TableHead>
                      <TableHead>排名</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <TableRow key={i}>
                        <TableCell>关键词1</TableCell>
                        <TableCell>搜索结果标题 {i}</TableCell>
                        <TableCell className="text-blue-600">example{i}.com</TableCell>
                        <TableCell>{i}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="mt-4 flex justify-center">
                <Button variant="outline" asChild>
                  <Link href={`/results/collection?task=${task.id}`}>查看全部结果</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
