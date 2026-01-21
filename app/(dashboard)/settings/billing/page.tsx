"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, Download, CreditCard } from "lucide-react"
import { mockDashboardStats } from "@/lib/mock/data"

export default function BillingPage() {
  const stats = mockDashboardStats

  return (
    <div className="space-y-6">
      {/* Current Plan */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>当前套餐</CardTitle>
            <CardDescription>专业版</CardDescription>
          </div>
          <Button>
            <ArrowUpRight className="mr-2 h-4 w-4" />
            升级套餐
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">有效期至: 2026-02-15</p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>账号上限</span>
                <span className="text-muted-foreground">
                  已用 {stats.accountUsed} / {stats.accountQuota} 个
                </span>
              </div>
              <Progress value={(stats.accountUsed / stats.accountQuota) * 100} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>每日任务</span>
                <span className="text-muted-foreground">
                  今日 {stats.taskUsed.toLocaleString()} / {stats.taskQuota.toLocaleString()} 次
                </span>
              </div>
              <Progress value={(stats.taskUsed / stats.taskQuota) * 100} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>并发上限</span>
                <span className="text-muted-foreground">
                  当前 {stats.concurrencyUsed} / {stats.concurrencyQuota} 个
                </span>
              </div>
              <Progress value={(stats.concurrencyUsed / stats.concurrencyQuota) * 100} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>团队成员</span>
                <span className="text-muted-foreground">已用 5 / 10 人</span>
              </div>
              <Progress value={50} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Billing History */}
      <Card>
        <CardHeader>
          <CardTitle>账单历史</CardTitle>
          <CardDescription>查看历史账单记录</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>月份</TableHead>
                <TableHead>套餐费用</TableHead>
                <TableHead>超量费用</TableHead>
                <TableHead>合计</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">2026-01</TableCell>
                <TableCell>¥299</TableCell>
                <TableCell>¥0</TableCell>
                <TableCell className="font-medium">¥299</TableCell>
                <TableCell>
                  <Badge variant="warning">待支付</Badge>
                </TableCell>
                <TableCell>
                  <Button size="sm">
                    <CreditCard className="mr-2 h-4 w-4" />
                    支付
                  </Button>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">2025-12</TableCell>
                <TableCell>¥299</TableCell>
                <TableCell>¥45</TableCell>
                <TableCell className="font-medium">¥344</TableCell>
                <TableCell>
                  <Badge variant="success">已支付</Badge>
                </TableCell>
                <TableCell>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    详情
                  </Button>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">2025-11</TableCell>
                <TableCell>¥299</TableCell>
                <TableCell>¥0</TableCell>
                <TableCell className="font-medium">¥299</TableCell>
                <TableCell>
                  <Badge variant="success">已支付</Badge>
                </TableCell>
                <TableCell>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    详情
                  </Button>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Plan Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>套餐对比</CardTitle>
          <CardDescription>选择适合您的套餐</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                name: "基础版",
                price: "¥99/月",
                current: false,
                features: ["50 个账号", "1,000 次/日", "5 并发", "3 成员"],
              },
              {
                name: "专业版",
                price: "¥299/月",
                current: true,
                recommended: true,
                features: ["200 个账号", "10,000 次/日", "20 并发", "10 成员"],
              },
              {
                name: "企业版",
                price: "¥999/月",
                current: false,
                features: ["不限账号", "不限次数", "自定义并发", "不限成员", "专属客服"],
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-lg border p-4 ${
                  plan.recommended ? "border-primary" : ""
                }`}
              >
                <div className="mb-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{plan.name}</h3>
                    {plan.recommended && (
                      <Badge variant="default">推荐</Badge>
                    )}
                  </div>
                  <p className="text-2xl font-bold">{plan.price}</p>
                </div>
                <ul className="mb-4 space-y-2 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={plan.current ? "outline" : "default"}
                  disabled={plan.current}
                >
                  {plan.current ? "当前套餐" : "升级"}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
