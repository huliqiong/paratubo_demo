"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Separator } from "@/components/ui/separator"
import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"

export default function SecurityPage() {
  const [showPasswords, setShowPasswords] = useState(false)

  return (
    <div className="space-y-6">
      {/* Password */}
      <Card>
        <CardHeader>
          <CardTitle>登录密码</CardTitle>
          <CardDescription>上次修改: 2025-12-01</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="currentPassword">当前密码</Label>
            <div className="relative max-w-sm">
              <Input
                id="currentPassword"
                type={showPasswords ? "text" : "password"}
                placeholder="••••••••"
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                onClick={() => setShowPasswords(!showPasswords)}
              >
                {showPasswords ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="newPassword">新密码</Label>
            <Input
              id="newPassword"
              type={showPasswords ? "text" : "password"}
              placeholder="••••••••"
              className="max-w-sm"
            />
            <p className="text-xs text-muted-foreground">至少8位，包含字母和数字</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">确认新密码</Label>
            <Input
              id="confirmPassword"
              type={showPasswords ? "text" : "password"}
              placeholder="••••••••"
              className="max-w-sm"
            />
          </div>
          <Button>确认修改</Button>
        </CardContent>
      </Card>

      {/* Two-Factor */}
      <Card>
        <CardHeader>
          <CardTitle>两步验证</CardTitle>
          <CardDescription>开启后登录时需要输入验证码</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">两步验证</p>
              <p className="text-sm text-muted-foreground">
                使用验证器应用生成一次性验证码
              </p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>

      {/* Login History */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>登录记录</CardTitle>
            <CardDescription>查看最近的登录活动</CardDescription>
          </div>
          <Button variant="outline" className="text-destructive">
            退出所有设备登录
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>时间</TableHead>
                <TableHead>IP 地址</TableHead>
                <TableHead>设备</TableHead>
                <TableHead>地点</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { time: "今天 14:30", ip: "123.45.67.89", device: "Chrome/Mac", location: "北京" },
                { time: "今天 09:15", ip: "123.45.67.89", device: "Chrome/Mac", location: "北京" },
                { time: "昨天 18:20", ip: "98.76.54.32", device: "Safari/iPhone", location: "上海" },
                { time: "前天 10:00", ip: "123.45.67.89", device: "Chrome/Mac", location: "北京" },
              ].map((record, i) => (
                <TableRow key={i}>
                  <TableCell>{record.time}</TableCell>
                  <TableCell className="font-mono text-sm">{record.ip}</TableCell>
                  <TableCell>{record.device}</TableCell>
                  <TableCell>{record.location}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
