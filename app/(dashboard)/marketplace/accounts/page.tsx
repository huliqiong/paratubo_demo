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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Search, ArrowLeft } from "lucide-react"

const accounts = [
  { id: "fb-standard", name: "FB养号账号-标准", platform: "Facebook", type: "养号", duration: "3个月+", price: 89, stock: 156 },
  { id: "fb-premium", name: "FB养号账号-高级", platform: "Facebook", type: "养号", duration: "6个月+", price: 149, stock: 45 },
  { id: "ig-standard", name: "IG养号账号-标准", platform: "Instagram", type: "养号", duration: "2个月+", price: 69, stock: 89 },
  { id: "google-standard", name: "Google采集账号", platform: "Google", type: "采集", duration: "-", price: 49, stock: 234 },
  { id: "tg-bulk", name: "TG群发账号", platform: "Telegram", type: "群发", duration: "1个月+", price: 39, stock: 178 },
]

export default function AccountsListPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/marketplace">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">账号购买</h1>
          <p className="text-muted-foreground">选择适合您的账号</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="平台" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部平台</SelectItem>
                  <SelectItem value="facebook">Facebook</SelectItem>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="google">Google</SelectItem>
                  <SelectItem value="telegram">Telegram</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部类型</SelectItem>
                  <SelectItem value="nurture">养号</SelectItem>
                  <SelectItem value="collect">采集</SelectItem>
                  <SelectItem value="bulk">群发</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="价格区间" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部价格</SelectItem>
                  <SelectItem value="0-50">¥0-50</SelectItem>
                  <SelectItem value="50-100">¥50-100</SelectItem>
                  <SelectItem value="100+">¥100+</SelectItem>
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
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>账号名称</TableHead>
                <TableHead>平台</TableHead>
                <TableHead>类型</TableHead>
                <TableHead>养号时长</TableHead>
                <TableHead>价格</TableHead>
                <TableHead>库存</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {accounts.map((account) => (
                <TableRow key={account.id}>
                  <TableCell className="font-medium">{account.name}</TableCell>
                  <TableCell>{account.platform}</TableCell>
                  <TableCell>{account.type}</TableCell>
                  <TableCell>{account.duration}</TableCell>
                  <TableCell className="font-semibold">¥{account.price}</TableCell>
                  <TableCell>{account.stock} 个</TableCell>
                  <TableCell>
                    <Button size="sm" asChild>
                      <Link href={`/marketplace/accounts/${account.id}`}>查看</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
