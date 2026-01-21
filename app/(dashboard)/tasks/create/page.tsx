"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ChevronLeft, ChevronRight, Sprout, Package, MessageSquare, AlertTriangle } from "lucide-react"
import { mockPools } from "@/lib/mock/data"
import { cn } from "@/lib/utils"

type TaskScenario = "nurturing" | "collection" | "broadcast" | null

const steps = [
  { id: 1, name: "选择场景" },
  { id: 2, name: "配置参数" },
  { id: 3, name: "选择号池" },
  { id: 4, name: "确认执行" },
]

export default function CreateTaskPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [scenario, setScenario] = useState<TaskScenario>(null)
  const [taskName, setTaskName] = useState("")
  const [selectedPool, setSelectedPool] = useState<string>("")
  const [executionMode, setExecutionMode] = useState("immediate")
  const [concurrency, setConcurrency] = useState("10")

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return scenario !== null
      case 2:
        return taskName.length > 0
      case 3:
        return selectedPool.length > 0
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
      router.push("/tasks")
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((s) => s - 1)
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">创建任务</h1>
        <p className="text-muted-foreground">配置并启动新的自动化任务</p>
      </div>

      {/* Steps */}
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium",
                  currentStep >= step.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {step.id}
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

      <Separator />

      {/* Step Content */}
      <div className="min-h-[400px]">
        {/* Step 1: Select Scenario */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">选择任务场景</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <Card
                className={cn(
                  "cursor-pointer transition-colors hover:border-primary",
                  scenario === "nurturing" && "border-primary bg-primary/5"
                )}
                onClick={() => setScenario("nurturing")}
              >
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Sprout className="h-5 w-5 text-green-500" />
                    <CardTitle className="text-base">养号</CardTitle>
                  </div>
                  <CardDescription>浏览/点赞/发布内容</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    保持账号活跃，降低被封风险。支持定时执行和自定义操作频率。
                  </p>
                </CardContent>
              </Card>
              <Card
                className={cn(
                  "cursor-pointer transition-colors hover:border-primary",
                  scenario === "collection" && "border-primary bg-primary/5"
                )}
                onClick={() => setScenario("collection")}
              >
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-blue-500" />
                    <CardTitle className="text-base">采集</CardTitle>
                  </div>
                  <CardDescription>搜索结果/商家信息</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    批量获取公开信息。支持 Google 搜索、Google Maps、Telegram 群等。
                  </p>
                </CardContent>
              </Card>
              <Card
                className={cn(
                  "cursor-pointer transition-colors hover:border-primary",
                  scenario === "broadcast" && "border-primary bg-primary/5"
                )}
                onClick={() => setScenario("broadcast")}
              >
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-purple-500" />
                    <CardTitle className="text-base">群发</CardTitle>
                  </div>
                  <CardDescription>私信/评论/@提及</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    批量触达目标用户。支持内容模板和发送频率控制。
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Step 2: Configure Parameters */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">配置任务参数</h2>
            {scenario === "collection" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="collectionType">采集类型</Label>
                  <Select defaultValue="google_search">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="google_search">Google 搜索</SelectItem>
                      <SelectItem value="google_maps">Google Maps 商家</SelectItem>
                      <SelectItem value="telegram_members">Telegram 群成员</SelectItem>
                      <SelectItem value="discord_members">Discord 群成员</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="taskName">任务名称</Label>
                  <Input
                    id="taskName"
                    placeholder="例如：Google关键词采集_0116"
                    value={taskName}
                    onChange={(e) => setTaskName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="keywords">关键词列表</Label>
                  <Textarea
                    id="keywords"
                    placeholder="每行一个关键词"
                    className="min-h-[120px]"
                  />
                  <p className="text-xs text-muted-foreground">共 0 个关键词</p>
                </div>
                <div className="space-y-2">
                  <Label>每个关键词采集结果数</Label>
                  <Select defaultValue="10">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10 条</SelectItem>
                      <SelectItem value="20">20 条</SelectItem>
                      <SelectItem value="50">50 条</SelectItem>
                      <SelectItem value="100">100 条</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
            {scenario === "nurturing" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>平台</Label>
                  <Select defaultValue="facebook">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="facebook">Facebook</SelectItem>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="twitter">Twitter/X</SelectItem>
                      <SelectItem value="tiktok">TikTok</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="taskName">任务名称</Label>
                  <Input
                    id="taskName"
                    placeholder="例如：FB每日养号-点赞"
                    value={taskName}
                    onChange={(e) => setTaskName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>操作类型（可多选）</Label>
                  <div className="flex flex-wrap gap-2">
                    {["浏览", "点赞", "评论", "转发", "关注"].map((action) => (
                      <Button key={action} variant="outline" size="sm">
                        {action}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {scenario === "broadcast" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>平台</Label>
                  <Select defaultValue="telegram">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="telegram">Telegram</SelectItem>
                      <SelectItem value="discord">Discord</SelectItem>
                      <SelectItem value="facebook">Facebook</SelectItem>
                      <SelectItem value="instagram">Instagram</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="taskName">任务名称</Label>
                  <Input
                    id="taskName"
                    placeholder="例如：TG批量私信"
                    value={taskName}
                    onChange={(e) => setTaskName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="recipients">接收者列表</Label>
                  <Textarea
                    id="recipients"
                    placeholder="每行一个用户名，例如 @username"
                    className="min-h-[100px]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">消息内容</Label>
                  <Textarea
                    id="message"
                    placeholder="输入要发送的消息内容..."
                    className="min-h-[100px]"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Select Pool */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">选择号池</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {mockPools.map((pool) => (
                <Card
                  key={pool.id}
                  className={cn(
                    "cursor-pointer transition-colors hover:border-primary",
                    selectedPool === pool.id && "border-primary bg-primary/5"
                  )}
                  onClick={() => setSelectedPool(pool.id)}
                >
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{pool.name}</CardTitle>
                    <CardDescription>{pool.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-4 text-sm">
                      <span>{pool.accountCount} 个账号</span>
                      <span className="text-green-600">{pool.onlineCount} 在线</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="font-medium">执行方式</h3>
              <RadioGroup value={executionMode} onValueChange={setExecutionMode}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="immediate" id="immediate" />
                  <Label htmlFor="immediate">立即执行</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="scheduled" id="scheduled" />
                  <Label htmlFor="scheduled">定时执行</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="periodic" id="periodic" />
                  <Label htmlFor="periodic">周期执行</Label>
                </div>
              </RadioGroup>

              <div className="space-y-2">
                <Label>最大并发数</Label>
                <Select value={concurrency} onValueChange={setConcurrency}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5</SelectItem>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="15">15</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">号池上限: 20</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Confirm */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold">确认任务配置</h2>
            <Card>
              <CardContent className="pt-6">
                <dl className="space-y-4">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">任务名称</dt>
                    <dd className="font-medium">{taskName || "未设置"}</dd>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">场景类型</dt>
                    <dd className="font-medium">
                      {scenario === "nurturing" ? "养号" : scenario === "collection" ? "采集" : "群发"}
                    </dd>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">使用号池</dt>
                    <dd className="font-medium">
                      {mockPools.find((p) => p.id === selectedPool)?.name || "未选择"}
                    </dd>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">执行方式</dt>
                    <dd className="font-medium">
                      {executionMode === "immediate" ? "立即执行" : executionMode === "scheduled" ? "定时执行" : "周期执行"}
                    </dd>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">并发数</dt>
                    <dd className="font-medium">{concurrency}</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>

            <div className="flex items-center gap-2 rounded-lg border border-yellow-200 bg-yellow-50 p-3">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <span className="text-sm text-yellow-800">
                预计消耗任务配额: 100 次 (剩余: 7,200 次)
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between border-t pt-4">
        <Button variant="outline" onClick={handleBack} disabled={currentStep === 1}>
          <ChevronLeft className="mr-2 h-4 w-4" />
          上一步
        </Button>
        <div className="flex gap-2">
          {currentStep === 4 && (
            <Button variant="outline">保存为模板</Button>
          )}
          <Button onClick={handleNext} disabled={!canProceed()}>
            {currentStep === 4 ? "确认执行" : "下一步"}
            {currentStep < 4 && <ChevronRight className="ml-2 h-4 w-4" />}
          </Button>
        </div>
      </div>
    </div>
  )
}
