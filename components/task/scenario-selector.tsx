"use client"

import { useRouter } from "next/navigation"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Facebook, Instagram, Send, MessageCircle, Mail } from "lucide-react"

interface ScenarioSelectorProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const scenarios = {
  nurturing: {
    title: "养号",
    items: [
      { id: "google_search_nurturing", name: "Google 搜索养号", icon: Search, href: "/tasks/create/google-nurturing" },
      { id: "facebook_nurturing", name: "Facebook 养号", icon: Facebook, href: "/tasks/create/facebook-nurturing" },
      { id: "facebook_marketing", name: "Facebook 营销", icon: Facebook, href: "/tasks/create/facebook-marketing" },
      { id: "instagram_nurturing", name: "Instagram 浏览养号", icon: Instagram, href: "/tasks/create/instagram-nurturing" },
    ],
  },
  collection: {
    title: "采集",
    items: [
      { id: "google_search_collection", name: "Google 搜索采集", icon: Search, href: "/tasks/create/google-collection" },
      { id: "social_collection", name: "社交媒体采集", icon: MessageCircle, href: "/tasks/create/social-collection" },
    ],
  },
  broadcast: {
    title: "群发",
    items: [
      { id: "telegram_broadcast", name: "Telegram 群发", icon: Send, href: "/tasks/create/telegram-broadcast" },
      { id: "discord_broadcast", name: "Discord 群发", icon: MessageCircle, href: "/tasks/create/discord-broadcast" },
      { id: "email_broadcast", name: "邮件群发", icon: Mail, href: "/tasks/create/email-broadcast" },
    ],
  },
}

export function ScenarioSelector({ open, onOpenChange }: ScenarioSelectorProps) {
  const router = useRouter()

  const handleSelect = (href: string) => {
    onOpenChange(false)
    router.push(href)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>选择任务场景</DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          {Object.entries(scenarios).map(([key, group]) => (
            <div key={key} className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground">{group.title}</h3>
              <div className="grid grid-cols-4 gap-3">
                {group.items.map((item) => (
                  <Card
                    key={item.id}
                    className="cursor-pointer transition-colors hover:border-primary hover:bg-primary/5"
                    onClick={() => handleSelect(item.href)}
                  >
                    <CardContent className="flex flex-col items-center justify-center p-4 text-center">
                      <item.icon className="h-6 w-6 mb-2 text-muted-foreground" />
                      <span className="text-sm font-medium">{item.name}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
