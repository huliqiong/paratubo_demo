"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  ChevronDown,
  ChevronUp,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Zap,
  Plus,
  User,
  Database,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { mockYesterdayOverview, mockPendingIssues } from "@/lib/mock/data"
import Link from "next/link"
import { cn } from "@/lib/utils"

type BusinessCardProps = {
  title: string
  icon: string
  mainValue: string
  mainLabel: string
  secondaryValue: string
  secondaryLabel: string
  pools: Array<{
    name: string
    value: string
    rate: number
  }>
  detailLink: string
  isEmpty?: boolean
}

function BusinessCard({
  title,
  icon,
  mainValue,
  mainLabel,
  secondaryValue,
  secondaryLabel,
  pools,
  detailLink,
  isEmpty,
}: BusinessCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  if (isEmpty) {
    return (
      <Card className="opacity-60">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-lg">
            <span className="text-2xl">{icon}</span>
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <p className="text-muted-foreground text-center py-4">昨日无任务</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-lg">
              <span className="text-2xl">{icon}</span>
              {title}
            </CardTitle>
            {isExpanded && (
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  <ChevronUp className="h-4 w-4" />
                </Button>
              </CollapsibleTrigger>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {!isExpanded ? (
            <>
              <div className="space-y-1">
                <p className="text-2xl font-bold">{mainValue}</p>
                <p className="text-sm text-muted-foreground">{mainLabel}</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{secondaryLabel}</span>
                <span className="text-sm font-medium">{secondaryValue}</span>
              </div>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm" className="w-full justify-center text-muted-foreground">
                  按号池查看 <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </CollapsibleTrigger>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between text-sm">
                <span>{mainValue} {mainLabel}</span>
                <span className="font-medium">{secondaryLabel} {secondaryValue}</span>
              </div>
              <CollapsibleContent>
                <div className="border-t pt-3 space-y-2">
                  {pools.map((pool) => (
                    <div key={pool.name} className="flex items-center justify-between text-sm">
                      <span>{pool.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-muted-foreground">{pool.value}</span>
                        <span className={cn(
                          "font-medium",
                          pool.rate >= 95 ? "text-green-600" : pool.rate >= 85 ? "text-yellow-600" : "text-red-600"
                        )}>
                          {pool.rate.toFixed(1)}%
                          {pool.rate >= 95 ? " ✓" : pool.rate < 85 ? " ⚠" : ""}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t mt-3 pt-3">
                  <Button variant="ghost" size="sm" className="w-full justify-center" asChild>
                    <Link href={detailLink}>
                      查看任务详情 <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CollapsibleContent>
            </>
          )}
        </CardContent>
      </Collapsible>
    </Card>
  )
}

export default function DashboardPage() {
  const [issuesExpanded, setIssuesExpanded] = useState(false)
  const overview = mockYesterdayOverview
  const issues = mockPendingIssues

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">昨日业务概览</h1>
          <p className="text-muted-foreground">查看昨天的业务执行情况</p>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Zap className="mr-2 h-4 w-4" />
                快捷操作
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href="/tasks/create">
                  <Plus className="mr-2 h-4 w-4" />
                  创建任务
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/accounts">
                  <User className="mr-2 h-4 w-4" />
                  添加账号
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/pools">
                  <Database className="mr-2 h-4 w-4" />
                  新建号池
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Select defaultValue="yesterday">
            <SelectTrigger className="w-32">
              <SelectValue placeholder="时间范围" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="yesterday">昨天</SelectItem>
              <SelectItem value="week">过去7天</SelectItem>
              <SelectItem value="custom">自定义</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Business Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <BusinessCard
          title="养号"
          icon="🌱"
          mainValue={`${overview.nurturing.accountsExecuted} 个账号执行`}
          mainLabel=""
          secondaryValue={`${overview.nurturing.successRate}%`}
          secondaryLabel="成功率"
          pools={overview.nurturing.byPool.map((p) => ({
            name: p.poolName,
            value: `${p.accounts}个`,
            rate: p.successRate,
          }))}
          detailLink="/results/nurturing"
        />

        <BusinessCard
          title="采集"
          icon="📦"
          mainValue={`${overview.collection.dataCollected.toLocaleString()} 条数据`}
          mainLabel=""
          secondaryValue={`${overview.collection.successRate}%`}
          secondaryLabel="成功率"
          pools={overview.collection.byPool.map((p) => ({
            name: p.poolName,
            value: `${p.accounts}个账号`,
            rate: p.successRate,
          }))}
          detailLink="/results/collection"
        />

        <BusinessCard
          title="群发"
          icon="📨"
          mainValue={`${overview.broadcast.peopleReached} 人触达`}
          mainLabel=""
          secondaryValue={`${overview.broadcast.deliveryRate}%`}
          secondaryLabel="送达率"
          pools={overview.broadcast.byPool.map((p) => ({
            name: p.poolName,
            value: `${p.accounts}个账号`,
            rate: p.deliveryRate,
          }))}
          detailLink="/results/broadcast"
        />
      </div>

      {/* Pending Issues */}
      {issues.length > 0 ? (
        <Collapsible open={issuesExpanded} onOpenChange={setIssuesExpanded}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-base font-medium">
                    <AlertCircle className="h-4 w-4 text-yellow-500" />
                    需要关注 ({issues.length})
                  </CardTitle>
                  {issuesExpanded ? (
                    <ChevronUp className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="pt-0">
                <div className="space-y-2">
                  {issues.map((issue) => (
                    <div
                      key={issue.id}
                      className="flex items-center justify-between rounded-lg border p-3"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "h-2 w-2 rounded-full",
                            issue.severity === "error" ? "bg-red-500" : "bg-yellow-500"
                          )}
                        />
                        <div>
                          <p className="text-sm font-medium">{issue.title}</p>
                          <p className="text-xs text-muted-foreground">{issue.detail}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={issue.link}>
                          去处理 <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>
      ) : (
        <Card>
          <CardContent className="py-4">
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <CheckCircle className="h-4 w-4 text-green-500" />
              一切正常，无需处理
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
