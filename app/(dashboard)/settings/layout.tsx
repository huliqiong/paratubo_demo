"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Key, Webhook, Users, CreditCard, User, Shield } from "lucide-react"

const settingsNav = [
  { name: "API Key 管理", href: "/settings/api-keys", icon: Key },
  { name: "Webhook 配置", href: "/settings/webhooks", icon: Webhook },
  { name: "团队成员", href: "/settings/team", icon: Users },
  { name: "套餐与账单", href: "/settings/billing", icon: CreditCard },
  { name: "个人设置", href: "/settings/profile", icon: User },
  { name: "安全设置", href: "/settings/security", icon: Shield },
]

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">设置</h1>
        <p className="text-muted-foreground">管理您的账户和系统设置</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <nav className="w-48 shrink-0 space-y-1">
          {settingsNav.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            )
          })}
        </nav>

        {/* Content */}
        <div className="flex-1">{children}</div>
      </div>
    </div>
  )
}
