"use client"

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"
import { googleNurturingPresets } from "@/lib/mock/data"
import type { GoogleNurturingConfig, NurturingIntensity } from "@/types"

interface GoogleNurturingConfigProps {
  value: GoogleNurturingConfig
  onChange: (value: GoogleNurturingConfig) => void
}

const intensityLabels: Record<Exclude<NurturingIntensity, 'custom'>, { label: string; time: string }> = {
  light: { label: "轻度", time: "5-10分钟" },
  medium: { label: "中度", time: "15-25分钟" },
  heavy: { label: "重度", time: "30-45分钟" },
}

export function GoogleNurturingConfigComponent({ value, onChange }: GoogleNurturingConfigProps) {
  const [isParamsOpen, setIsParamsOpen] = useState(false)

  const handleKeywordsChange = (text: string) => {
    const keywords = text.split('\n').filter((k) => k.trim())
    onChange({ ...value, keywords })
  }

  const handleIntensityChange = (intensity: NurturingIntensity) => {
    if (intensity === 'custom') {
      onChange({ ...value, intensity })
    } else {
      onChange({
        ...value,
        intensity,
        params: googleNurturingPresets[intensity],
      })
    }
  }

  const handleParamChange = (
    field: keyof GoogleNurturingConfig['params'],
    subField: 'min' | 'max' | null,
    val: string
  ) => {
    const num = parseInt(val, 10) || 0
    if (subField) {
      onChange({
        ...value,
        intensity: 'custom',
        params: {
          ...value.params,
          [field]: {
            ...(value.params[field] as { min: number; max: number }),
            [subField]: num,
          },
        },
      })
    } else {
      onChange({
        ...value,
        intensity: 'custom',
        params: {
          ...value.params,
          [field]: num,
        },
      })
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label className="text-base font-medium">搜索关键词 *</Label>
        <Textarea
          placeholder="每行一个关键词,系统将随机选择"
          className="min-h-[150px]"
          value={value.keywords.join('\n')}
          onChange={(e) => handleKeywordsChange(e.target.value)}
        />
        <p className="text-sm text-muted-foreground">
          已输入 {value.keywords.length} 个关键词
        </p>
      </div>

      <div className="border-t pt-4 space-y-3">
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

      <Collapsible open={isParamsOpen} onOpenChange={setIsParamsOpen}>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" className="w-full justify-center">
            查看详细参数
            {isParamsOpen ? (
              <ChevronUp className="ml-2 h-4 w-4" />
            ) : (
              <ChevronDown className="ml-2 h-4 w-4" />
            )}
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="space-y-4 rounded-lg border p-4 mt-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm">搜索次数 (次/账号)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    min={1}
                    value={value.params.searchCount.min}
                    onChange={(e) => handleParamChange('searchCount', 'min', e.target.value)}
                    className="w-20"
                  />
                  <span>-</span>
                  <Input
                    type="number"
                    min={1}
                    value={value.params.searchCount.max}
                    onChange={(e) => handleParamChange('searchCount', 'max', e.target.value)}
                    className="w-20"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm">搜索间隔 (秒)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    min={1}
                    value={value.params.searchInterval.min}
                    onChange={(e) => handleParamChange('searchInterval', 'min', e.target.value)}
                    className="w-20"
                  />
                  <span>-</span>
                  <Input
                    type="number"
                    min={1}
                    value={value.params.searchInterval.max}
                    onChange={(e) => handleParamChange('searchInterval', 'max', e.target.value)}
                    className="w-20"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm">页面停留 (秒)</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    min={1}
                    value={value.params.pageStayTime.min}
                    onChange={(e) => handleParamChange('pageStayTime', 'min', e.target.value)}
                    className="w-20"
                  />
                  <span>-</span>
                  <Input
                    type="number"
                    min={1}
                    value={value.params.pageStayTime.max}
                    onChange={(e) => handleParamChange('pageStayTime', 'max', e.target.value)}
                    className="w-20"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm">滚动概率 (%)</Label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={value.params.scrollProbability}
                  onChange={(e) => handleParamChange('scrollProbability', null, e.target.value)}
                  className="w-20"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">点击结果概率 (%)</Label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={value.params.clickResultProbability}
                  onChange={(e) => handleParamChange('clickResultProbability', null, e.target.value)}
                  className="w-20"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">打开新标签概率 (%)</Label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={value.params.newTabProbability}
                  onChange={(e) => handleParamChange('newTabProbability', null, e.target.value)}
                  className="w-20"
                />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              ℹ️ 修改参数后将切换为"自定义"模式
            </p>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
