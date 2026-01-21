"use client"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import type { TaskErrorHandling } from "@/types"

interface ErrorHandlingConfigProps {
  value: TaskErrorHandling
  onChange: (value: TaskErrorHandling) => void
}

export function ErrorHandlingConfig({ value, onChange }: ErrorHandlingConfigProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label className="text-base font-medium">遇到验证码时</Label>
        <RadioGroup
          value={value.onCaptcha}
          onValueChange={(v: 'skip' | 'pause') => onChange({ ...value, onCaptcha: v })}
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem value="skip" id="captcha-skip" />
            <Label htmlFor="captcha-skip" className="font-normal">
              跳过该账号，继续执行下一个
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="pause" id="captcha-pause" />
            <Label htmlFor="captcha-pause" className="font-normal">
              暂停任务，等待人工处理
            </Label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-3">
        <Label className="text-base font-medium">账号执行失败时</Label>
        <RadioGroup
          value={value.onFailure}
          onValueChange={(v: 'skip' | 'pause' | 'retry') => onChange({ ...value, onFailure: v })}
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem value="skip" id="failure-skip" />
            <Label htmlFor="failure-skip" className="font-normal">
              跳过该账号，继续执行下一个
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="pause" id="failure-pause" />
            <Label htmlFor="failure-pause" className="font-normal">
              暂停任务，等待人工处理
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="retry" id="failure-retry" />
            <Label htmlFor="failure-retry" className="font-normal">
              重试
            </Label>
            {value.onFailure === 'retry' && (
              <div className="flex items-center gap-1 ml-2">
                <Input
                  type="number"
                  min={1}
                  max={10}
                  value={value.retryCount || 3}
                  onChange={(e) => onChange({ ...value, retryCount: parseInt(e.target.value, 10) || 3 })}
                  className="w-16 h-8"
                />
                <span className="text-sm text-muted-foreground">次后跳过</span>
              </div>
            )}
          </div>
        </RadioGroup>
      </div>
    </div>
  )
}
