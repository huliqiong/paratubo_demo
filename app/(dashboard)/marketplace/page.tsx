import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search } from "lucide-react"

export default function MarketplacePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">账号商城</h1>
        <p className="text-muted-foreground">购买账号或租用号池，快速开始您的任务</p>
      </div>

      <Tabs defaultValue="accounts" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="accounts">账号购买</TabsTrigger>
            <TabsTrigger value="pools">号池租用</TabsTrigger>
          </TabsList>

          <div className="relative w-64">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="搜索账号/号池" className="pl-8" />
          </div>
        </div>

        <TabsContent value="accounts" className="space-y-4">
          <div className="flex gap-2">
            <Button variant="outline" size="sm">全部</Button>
            <Button variant="outline" size="sm">Facebook</Button>
            <Button variant="outline" size="sm">Instagram</Button>
            <Button variant="outline" size="sm">Google</Button>
            <Button variant="outline" size="sm">Telegram</Button>
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">热门账号</h2>
              <Link href="/marketplace/accounts" className="text-sm text-primary hover:underline">
                查看全部 →
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">📘</span>
                    Facebook 养号账号
                  </CardTitle>
                  <CardDescription>已养3个月+</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">价格</span>
                      <span className="font-semibold">¥89/个</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">库存</span>
                      <span>156 个</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" asChild>
                    <Link href="/marketplace/accounts/fb-standard">查看详情</Link>
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">📷</span>
                    Instagram 养号账号
                  </CardTitle>
                  <CardDescription>已养2个月+</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">价格</span>
                      <span className="font-semibold">¥69/个</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">库存</span>
                      <span>89 个</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" asChild>
                    <Link href="/marketplace/accounts/ig-standard">查看详情</Link>
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">🔍</span>
                    Google 采集账号
                  </CardTitle>
                  <CardDescription>稳定可用</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">价格</span>
                      <span className="font-semibold">¥49/个</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">库存</span>
                      <span>234 个</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" asChild>
                    <Link href="/marketplace/accounts/google-standard">查看详情</Link>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="pools" className="space-y-4">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">号池租用</h2>
              <Link href="/marketplace/pools" className="text-sm text-primary hover:underline">
                查看全部 →
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">🏊</span>
                    FB养号池
                  </CardTitle>
                  <CardDescription>50个账号</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">适合日常养号</div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">并发上限</span>
                      <span>10</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">价格</span>
                      <span className="text-lg font-semibold">¥299/月</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" asChild>
                    <Link href="/marketplace/pools/fb-basic">查看详情</Link>
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">📦</span>
                    多平台采集池
                  </CardTitle>
                  <CardDescription>100个账号</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">适合大规模采集</div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">并发上限</span>
                      <span>30</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">价格</span>
                      <span className="text-lg font-semibold">¥599/月</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" asChild>
                    <Link href="/marketplace/pools/multi-platform">查看详情</Link>
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">📨</span>
                    TG群发池
                  </CardTitle>
                  <CardDescription>30个账号</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">适合批量私信</div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">并发上限</span>
                      <span>10</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">价格</span>
                      <span className="text-lg font-semibold">¥199/月</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" asChild>
                    <Link href="/marketplace/pools/tg-bulk">查看详情</Link>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
