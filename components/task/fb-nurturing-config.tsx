"use client"

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"
import { fbNurturingPresets } from "@/lib/mock/data"
import type { FBNurturingConfig, NurturingIntensity, FBActionConfig } from "@/types"

interface FBNurturingConfigProps {
  value: FBNurturingConfig
  onChange: (value: FBNurturingConfig) => void
}

const intensityLabels: Record<Exclude<NurturingIntensity, 'custom'>, { label: string; time: string }> = {
  light: { label: "轻度", time: "5-10分钟" },
  medium: { label: "中度", time: "15-30分钟" },
  heavy: { label: "重度", time: "30-60分钟" },
}

const actionLabels: Record<string, string> = {
  readNotification: "阅读通知",
  surfNewsFeed: "浏览动态",
  surfStory: "浏览Story",
  likePost: "点赞帖子",
  commentPost: "评论帖子",
  watchVideo: "观看视频",
  addFriend: "添加好友",
  acceptFriendRequest: "接受好友请求",
  likeFriendPost: "点赞好友帖子",
  replyDM: "回复私信",
}

export function FBNurturingConfigComponent({ value, onChange }: FBNurturingConfigProps) {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  const handleIntensityChange = (intensity: NurturingIntensity) => {
    if (intensity === 'custom') {
      onChange({ ...value, intensity })
    } else {
      onChange({
        ...value,
        intensity,
        actions: fbNurturingPresets[intensity],
      })
    }
  }

  const handleActionToggle = (actionKey: string, enabled: boolean) => {
    onChange({
      ...value,
      intensity: 'custom',
      actions: {
        ...value.actions,
        [actionKey]: typeof value.actions[actionKey as keyof typeof value.actions] === 'boolean'
          ? enabled
          : { ...(value.actions[actionKey as keyof typeof value.actions] as FBActionConfig), enabled },
      },
    })
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label className="text-base font-medium">养号强度</Label>
        <div className="grid grid-cols-3 gap-3">
          {(['light', 'medium', 'heavy'] as const).map((intensity) => (
            <div
              key={intensity}
              className={cn(
                "flex flex-col items-center justify-center rounded-lg border p-4 cursor-pointer transition-colors",
                value.intensity === intensity
                  ? "border-primary bg-primary/5"
                  : "hover:border-primary/50"
              )}
              onClick={() => handleIntensityChange(intensity)}
            >
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "h-3 w-3 rounded-full border-2",
                    value.intensity === intensity
                      ? "border-primary bg-primary"
                      : "border-muted-foreground"
                  )}
                />
                <span className="font-medium">{intensityLabels[intensity].label}</span>
              </div>
              <span className="text-sm text-muted-foreground mt-1">
                {intensityLabels[intensity].time}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Collapsible open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" className="w-full justify-center">
            查看行为配置
            {isDetailsOpen ? (
              <ChevronUp className="ml-2 h-4 w-4" />
            ) : (
              <ChevronDown className="ml-2 h-4 w-4" />
            )}
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="space-y-3 rounded-lg border p-4 mt-2">
            {Object.entries(actionLabels).map(([key, label]) => {
              const actionValue = value.actions[key as keyof typeof value.actions]
              const isEnabled = typeof actionValue === 'boolean' ? actionValue : (actionValue as FBActionConfig).enabled
              return (
                <div key={key} className="flex items-center justify-between">
                  <Label className="font-normal">{label}</Label>
                  <Switch
                    checked={isEnabled}
                    onCheckedChange={(checked) => handleActionToggle(key, checked)}
                  />
                </div>
              )
            })}
            <p className="text-sm text-muted-foreground pt-2">
              ℹ️ 修改配置后将切换为"自定义"模式
            </p>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
