"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Users,
  Database,
  ListTodo,
  FileText,
  BarChart3,
  FolderOpen,
  Settings,
  ShoppingCart,
  Image,
} from "lucide-react"

const navigationGroups = [
  {
    title: "资源管理",
    items: [
      { name: "我的账号", href: "/accounts", icon: Users },
      { name: "我的号池", href: "/pools", icon: Database },
      { name: "账号商城", href: "/marketplace", icon: ShoppingCart },
    ],
  },
  {
    title: "任务管理",
    items: [
      { name: "任务中心", href: "/tasks", icon: ListTodo },
      { name: "结果查看", href: "/results", icon: FileText },
      { name: "数据统计", href: "/stats", icon: BarChart3 },
      { name: "素材库", href: "/asset-libraries", icon: Image },
    ],
  },
]

const standaloneItems = [
  { name: "仪表盘", href: "/dashboard", icon: LayoutDashboard },
  { name: "内容库", href: "/content", icon: FolderOpen },
  { name: "设置", href: "/settings", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col border-r bg-background">
      {/* Logo */}
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-lg font-bold text-primary-foreground">S</span>
          </div>
          <span className="text-lg font-semibold">社媒自动化</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {/* Standalone items */}
        {standaloneItems.slice(0, 1).map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}

        {/* Navigation groups */}
        {navigationGroups.map((group, groupIndex) => (
          <div key={group.title} className={groupIndex > 0 ? "pt-4" : "pt-6"}>
            {/* Group divider */}
            <div className="mb-2 border-t border-border" />

            {/* Group title */}
            <div className="px-3 pb-2">
              <h3 className="text-xs font-medium text-muted-foreground">
                {group.title}
              </h3>
            </div>

            {/* Group items */}
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ml-3",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.name}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}

        {/* Remaining standalone items */}
        <div className="pt-6">
          <div className="mb-2 border-t border-border" />
          {standaloneItems.slice(1).map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="border-t p-4">
        <div className="rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">当前套餐</p>
          <p className="text-sm font-medium">专业版</p>
          <p className="text-xs text-muted-foreground">有效期至 2026-02-15</p>
        </div>
      </div>
    </div>
  )
}
