"use client"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import type { TaskSchedule, ScheduleFrequency } from "@/types"

interface ScheduleConfigProps {
  value: TaskSchedule
  onChange: (value: TaskSchedule) => void
}

const weekdayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

const timeOptions = Array.from({ length: 24 }, (_, i) => {
  const hour = String(i).padStart(2, '0')
  return `${hour}:00`
})

export function ScheduleConfig({ value, onChange }: ScheduleConfigProps) {
  const handleFrequencyChange = (frequency: ScheduleFrequency) => {
    onChange({
      ...value,
      frequency,
      weekdays: frequency === 'weekly' ? [1, 2, 3, 4, 5] : undefined,
    })
  }

  const handleWeekdayToggle = (day: number) => {
    const currentWeekdays = value.weekdays || []
    const newWeekdays = currentWeekdays.includes(day)
      ? currentWeekdays.filter((d) => d !== day)
      : [...currentWeekdays, day].sort()
    onChange({
      ...value,
      weekdays: newWeekdays,
    })
  }

  const handleTimeChange = (field: 'start' | 'end', time: string) => {
    onChange({
      ...value,
      timeWindow: {
        ...value.timeWindow,
        [field]: time,
      },
    })
  }

  const handleIntervalChange = (field: 'min' | 'max', val: string) => {
    const num = parseInt(val, 10) || 0
    onChange({
      ...value,
      accountInterval: {
        ...value.accountInterval,
        [field]: num,
      },
    })
  }

  const handleCustomIntervalChange = (val: string) => {
    const num = parseInt(val, 10) || 1
    onChange({
      ...value,
      customInterval: num,
    })
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label className="text-base font-medium">执行频率</Label>
        <RadioGroup value={value.frequency} onValueChange={handleFrequencyChange}>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="daily" id="daily" />
            <Label htmlFor="daily" className="font-normal">每天执行</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="weekly" id="weekly" />
            <Label htmlFor="weekly" className="font-normal">按周执行</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="custom" id="custom" />
            <Label htmlFor="custom" className="font-normal">
              自定义间隔
            </Label>
            {value.frequency === 'custom' && (
              <div className="flex items-center gap-2 ml-2">
                <span className="text-sm">每</span>
                <Input
                  type="number"
                  min={1}
                  value={value.customInterval || 1}
                  onChange={(e) => handleCustomIntervalChange(e.target.value)}
                  className="w-16 h-8"
                />
                <span className="text-sm">天执行一次</span>
              </div>
            )}
          </div>
        </RadioGroup>
      </div>

      {value.frequency === 'weekly' && (
        <div className="space-y-3">
          <Label className="text-sm text-muted-foreground">执行日期</Label>
          <div className="flex flex-wrap gap-2">
            {weekdayNames.map((name, index) => (
              <div key={index} className="flex items-center gap-1">
                <Checkbox
                  id={`weekday-${index}`}
                  checked={value.weekdays?.includes(index)}
                  onCheckedChange={() => handleWeekdayToggle(index)}
                />
                <Label htmlFor={`weekday-${index}`} className="text-sm font-normal">
                  {name}
                </Label>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="border-t pt-4 space-y-3">
        <Label className="text-base font-medium">执行时间窗口</Label>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Label className="text-sm text-muted-foreground">开始时间</Label>
            <Select value={value.timeWindow.start} onValueChange={(v) => handleTimeChange('start', v)}>
              <SelectTrigger className="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {timeOptions.map((time) => (
                  <SelectItem key={time} value={time}>{time}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Label className="text-sm text-muted-foreground">结束时间</Label>
            <Select value={value.timeWindow.end} onValueChange={(v) => handleTimeChange('end', v)}>
              <SelectTrigger className="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {timeOptions.map((time) => (
                  <SelectItem key={time} value={time}>{time}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          ℹ️ 系统将在此时间窗口内随机安排各账号执行
        </p>
      </div>

      <div className="border-t pt-4 space-y-3">
        <Label className="text-base font-medium">账号执行间隔</Label>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            min={1}
            value={value.accountInterval.min}
            onChange={(e) => handleIntervalChange('min', e.target.value)}
            className="w-20"
          />
          <span className="text-sm text-muted-foreground">-</span>
          <Input
            type="number"
            min={1}
            value={value.accountInterval.max}
            onChange={(e) => handleIntervalChange('max', e.target.value)}
            className="w-20"
          />
          <span className="text-sm text-muted-foreground">分钟</span>
        </div>
        <p className="text-sm text-muted-foreground">
          ℹ️ 每个账号开始执行的间隔，避免同时操作
        </p>
      </div>
    </div>
  )
}
