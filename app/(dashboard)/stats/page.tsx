"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Download, TrendingUp, TrendingDown, Minus } from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import { mockTaskStats, mockDashboardStats } from "@/lib/mock/data"

const COLORS = ["#22c55e", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"]

export default function StatsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">数据统计</h1>
          <p className="text-muted-foreground">查看账号和任务的统计分析</p>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="7days">
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">最近7天</SelectItem>
              <SelectItem value="30days">最近30天</SelectItem>
              <SelectItem value="90days">最近90天</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            导出报表
          </Button>
        </div>
      </div>

      {/* Core Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>任务执行总数</CardDescription>
            <CardTitle className="text-3xl">12,847</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center text-sm text-green-600">
              <TrendingUp className="mr-1 h-4 w-4" />
              +15.2% vs上周
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>任务成功率</CardDescription>
            <CardTitle className="text-3xl">94.6%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center text-sm text-green-600">
              <TrendingUp className="mr-1 h-4 w-4" />
              +2.1% vs上周
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>活跃账号数</CardDescription>
            <CardTitle className="text-3xl">142</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center text-sm text-green-600">
              <TrendingUp className="mr-1 h-4 w-4" />
              +5.0% vs上周
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>异常账号数</CardDescription>
            <CardTitle className="text-3xl">8</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center text-sm text-green-600">
              <TrendingDown className="mr-1 h-4 w-4" />
              -20.0% vs上周
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">数据概览</TabsTrigger>
          <TabsTrigger value="accounts">账号分析</TabsTrigger>
          <TabsTrigger value="tasks">任务分析</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4 space-y-4">
          {/* Task Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle>任务执行趋势</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockTaskStats.daily}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="success" name="成功" fill="#22c55e" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="failed" name="失败" fill="#ef4444" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            {/* By Type */}
            <Card>
              <CardHeader>
                <CardTitle>按场景分布</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={mockTaskStats.byType}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        label={({ name, value }) => `${name} ${value}%`}
                      >
                        {mockTaskStats.byType.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* By Platform */}
            <Card>
              <CardHeader>
                <CardTitle>按平台分布</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockTaskStats.byPlatform.map((item, index) => (
                    <div key={item.name} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span>{item.name}</span>
                        <span>{item.value}%</span>
                      </div>
                      <Progress value={item.value} className="h-2" style={{
                        '--progress-color': COLORS[index % COLORS.length]
                      } as React.CSSProperties} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="accounts" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>账号健康度分布</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span>优秀 (90-100%)</span>
                    <span>68个 (43.6%)</span>
                  </div>
                  <Progress value={43.6} className="h-3 bg-muted" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span>良好 (70-89%)</span>
                    <span>52个 (33.3%)</span>
                  </div>
                  <Progress value={33.3} className="h-3 bg-muted" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span>一般 (50-69%)</span>
                    <span>26个 (16.7%)</span>
                  </div>
                  <Progress value={16.7} className="h-3 bg-muted" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span>较差 (&lt;50%)</span>
                    <span>10个 (6.4%)</span>
                  </div>
                  <Progress value={6.4} className="h-3 bg-muted" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>账号使用排行</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>排名</TableHead>
                    <TableHead>账号名称</TableHead>
                    <TableHead>平台</TableHead>
                    <TableHead>执行次数</TableHead>
                    <TableHead>成功率</TableHead>
                    <TableHead>健康度</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { rank: 1, name: "fb_shop_001", platform: "Facebook", count: 456, rate: 98.2, health: 96 },
                    { rank: 2, name: "google_acc_01", platform: "Google", count: 423, rate: 97.6, health: 94 },
                    { rank: 3, name: "ig_main_012", platform: "Instagram", count: 389, rate: 95.1, health: 89 },
                    { rank: 4, name: "tg_bot_005", platform: "Telegram", count: 356, rate: 94.3, health: 87 },
                    { rank: 5, name: "fb_shop_023", platform: "Facebook", count: 334, rate: 91.2, health: 82 },
                  ].map((item) => (
                    <TableRow key={item.rank}>
                      <TableCell>{item.rank}</TableCell>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.platform}</TableCell>
                      <TableCell>{item.count}</TableCell>
                      <TableCell>{item.rate}%</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={item.health} className="h-2 w-16" />
                          <span className="text-sm">{item.health}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tasks" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>各场景成功率对比</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { name: "养号", total: 5782, success: 5634, rate: 97.4 },
                { name: "采集", total: 4521, success: 4203, rate: 93.0 },
                { name: "群发", total: 2544, success: 2239, rate: 88.0 },
              ].map((item) => (
                <div key={item.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-sm text-muted-foreground">
                      总计: {item.total.toLocaleString()} 成功: {item.success.toLocaleString()} 失败: {(item.total - item.success).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={item.rate} className="h-3" />
                    <span className="text-sm font-medium">{item.rate}%</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>失败原因分析</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>失败原因</TableHead>
                    <TableHead>次数</TableHead>
                    <TableHead>占比</TableHead>
                    <TableHead>趋势</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { reason: "频率限制", count: 312, percent: 40.5, trend: "up" },
                    { reason: "账号异常", count: 186, percent: 24.1, trend: "down" },
                    { reason: "页面加载超时", count: 145, percent: 18.8, trend: "flat" },
                    { reason: "验证码", count: 78, percent: 10.1, trend: "down" },
                    { reason: "其他", count: 50, percent: 6.5, trend: "flat" },
                  ].map((item) => (
                    <TableRow key={item.reason}>
                      <TableCell className="font-medium">{item.reason}</TableCell>
                      <TableCell>{item.count}</TableCell>
                      <TableCell>{item.percent}%</TableCell>
                      <TableCell>
                        {item.trend === "up" ? (
                          <div className="flex items-center text-red-600">
                            <TrendingUp className="mr-1 h-4 w-4" />
                            上升
                          </div>
                        ) : item.trend === "down" ? (
                          <div className="flex items-center text-green-600">
                            <TrendingDown className="mr-1 h-4 w-4" />
                            下降
                          </div>
                        ) : (
                          <div className="flex items-center text-muted-foreground">
                            <Minus className="mr-1 h-4 w-4" />
                            持平
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
