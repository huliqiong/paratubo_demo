"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { ChevronLeft, ChevronRight, Check } from "lucide-react"
import { StepNav } from "@/components/task/step-nav"
import { AccountSelector } from "@/components/task/account-selector"
import { ScheduleConfig } from "@/components/task/schedule-config"
import { ErrorHandlingConfig } from "@/components/task/error-handling-config"
import { FBMarketingConfigComponent } from "@/components/task/fb-marketing-config"
import { fbNurturingPresets } from "@/lib/mock/data"
import type {
  TaskAccountSource,
  ExecutionOrder,
  TaskSchedule,
  TaskErrorHandling,
  FBMarketingConfig,
} from "@/types"

const steps = [
  { id: 1, name: "基本设置" },
  { id: 2, name: "账号选择" },
  { id: 3, name: "行为配置" },
  { id: 4, name: "营销配置" },
  { id: 5, name: "执行计划" },
]

const defaultAccountSource: TaskAccountSource = {
  type: 'pool',
  onlineOnly: true,
}

const defaultSchedule: TaskSchedule = {
  frequency: 'weekly',
  weekdays: [1, 2, 3, 4, 5],
  timeWindow: { start: '09:00', end: '18:00' },
  accountInterval: { min: 5, max: 15 },
}

const defaultErrorHandling: TaskErrorHandling = {
  onCaptcha: 'skip',
  onFailure: 'skip',
}

const defaultMarketingConfig: FBMarketingConfig = {
  intensity: 'medium',
  actions: fbNurturingPresets.medium,
  viralPost: {
    enabled: false,
    count: { min: 1, max: 3 },
    publicGroups: [],
    assetLibraryId: '',
  },
}

export default function FacebookMarketingCreatePage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)

  const [taskName, setTaskName] = useState("")
  const [taskDescription, setTaskDescription] = useState("")
  const [accountSource, setAccountSource] = useState<TaskAccountSource>(defaultAccountSource)
  const [executionOrder, setExecutionOrder] = useState<ExecutionOrder>('sequential')
  const [marketingConfig, setMarketingConfig] = useState<FBMarketingConfig>(defaultMarketingConfig)
  const [errorHandling, setErrorHandling] = useState<TaskErrorHandling>(defaultErrorHandling)
  const [schedule, setSchedule] = useState<TaskSchedule>(defaultSchedule)

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return taskName.trim().length > 0
      case 2:
        return accountSource.type === 'pool'
          ? !!accountSource.poolId
          : (accountSource.accountIds?.length || 0) > 0
      case 3:
        return true
      case 4:
        return !marketingConfig.viralPost.enabled ||
          (marketingConfig.viralPost.publicGroups.length > 0 &&
           marketingConfig.viralPost.assetLibraryId)
      case 5:
        return true
      default:
        return false
    }
  }

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep((s) => s + 1)
    } else {
      console.log({
        taskName,
        taskDescription,
        accountSource,
        executionOrder,
        marketingConfig,
        errorHandling,
        schedule,
      })
      router.push("/tasks")
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((s) => s - 1)
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/tasks">
            <ChevronLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Facebook 营销</h1>
          <p className="text-muted-foreground">创建新的 Facebook 营销任务</p>
        </div>
      </div>

      <StepNav steps={steps} currentStep={currentStep} />
      <Separator />

      <div className="min-h-[400px]">
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="taskName">任务名称 *</Label>
              <Input
                id="taskName"
                placeholder="例如：每日FB营销-推广号池"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="taskDescription">任务描述</Label>
              <Textarea
                id="taskDescription"
                placeholder="可选的描述信息..."
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
              />
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <AccountSelector
            value={accountSource}
            onChange={setAccountSource}
            executionOrder={executionOrder}
            onExecutionOrderChange={setExecutionOrder}
            platformFilter="facebook"
          />
        )}

        {currentStep === 3 && (
          <ErrorHandlingConfig
            value={errorHandling}
            onChange={setErrorHandling}
          />
        )}

        {currentStep === 4 && (
          <FBMarketingConfigComponent
            value={marketingConfig}
            onChange={setMarketingConfig}
          />
        )}

        {currentStep === 5 && (
          <ScheduleConfig value={schedule} onChange={setSchedule} />
        )}
      </div>

      <div className="flex items-center justify-between border-t pt-4">
        <Button variant="outline" onClick={handleBack} disabled={currentStep === 1}>
          <ChevronLeft className="mr-2 h-4 w-4" />
          上一步
        </Button>
        <Button onClick={handleNext} disabled={!canProceed()}>
          {currentStep === 5 ? (
            <>
              <Check className="mr-2 h-4 w-4" />
              创建任务
            </>
          ) : (
            <>
              下一步
              <ChevronRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
