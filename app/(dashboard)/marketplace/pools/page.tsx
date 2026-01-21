import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, ArrowLeft } from "lucide-react"

const pools = [
  { id: "fb-basic", name: "FB养号池-基础", accounts: 50, platform: "Facebook", purpose: "日常养号", concurrent: 10, price: 299 },
  { id: "fb-pro", name: "FB养号池-专业", accounts: 100, platform: "Facebook", purpose: "规模化养号", concurrent: 20, price: 499 },
  { id: "multi-platform", name: "多平台采集池", accounts: 100, platform: "多平台", purpose: "大规模采集", concurrent: 30, price: 599 },
  { id: "tg-bulk", name: "TG群发池", accounts: 30, platform: "Telegram", purpose: "批量私信", concurrent: 10, price: 199 },
]

export default function PoolsListPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/marketplace">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">号池租用</h1>
          <p className="text-muted-foreground">选择适合您的号池</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="用途" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部用途</SelectItem>
                  <SelectItem value="nurture">养号</SelectItem>
                  <SelectItem value="collect">采集</SelectItem>
                  <SelectItem value="bulk">群发</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="平台" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部平台</SelectItem>
                  <SelectItem value="facebook">Facebook</SelectItem>
                  <SelectItem value="multi">多平台</SelectItem>
                  <SelectItem value="telegram">Telegram</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="价格区间" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部价格</SelectItem>
                  <SelectItem value="0-300">¥0-300</SelectItem>
                  <SelectItem value="300-500">¥300-500</SelectItem>
                  <SelectItem value="500+">¥500+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="搜索" className="pl-8" />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {pools.map((pool) => (
              <Card key={pool.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">
                      {pool.platform === "Facebook" ? "🏊" : pool.platform === "多平台" ? "📦" : "📨"}
                    </span>
                    {pool.name}
                  </CardTitle>
                  <CardDescription>{pool.accounts}个账号</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">平台</span>
                    <span>{pool.platform}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">适合</span>
                    <span>{pool.purpose}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">并发上限</span>
                    <span>{pool.concurrent}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t">
                    <span className="text-lg font-semibold">¥{pool.price}/月</span>
                    <Button asChild>
                      <Link href={`/marketplace/pools/${pool.id}`}>查看详情</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
