"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>个人信息</CardTitle>
          <CardDescription>管理您的个人资料</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Avatar */}
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="text-2xl">张</AvatarFallback>
            </Avatar>
            <Button variant="outline">更换头像</Button>
          </div>

          <Separator />

          {/* Form */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">姓名</Label>
              <Input id="name" defaultValue="张三" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">邮箱</Label>
              <div className="flex gap-2">
                <Input id="email" defaultValue="zhang@example.com" disabled />
                <Button variant="outline">修改邮箱</Button>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">手机号（可选）</Label>
              <Input id="phone" placeholder="+86 138****1234" />
            </div>
          </div>

          <Separator />

          {/* Team Info */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium">所属团队</h4>
            <div className="rounded-lg border p-4">
              <p className="font-medium">XX科技有限公司</p>
              <p className="text-sm text-muted-foreground">角色: 管理员</p>
              <p className="text-sm text-muted-foreground">加入时间: 2025-10-01</p>
            </div>
          </div>

          <div className="flex justify-end">
            <Button>保存修改</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
