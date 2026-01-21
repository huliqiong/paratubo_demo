"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { mockPools, mockAccounts, platformNames } from "@/lib/mock/data"
import type { TaskAccountSource, ExecutionOrder, Platform, AccountStatus } from "@/types"

interface AccountSelectorProps {
  value: TaskAccountSource
  onChange: (value: TaskAccountSource) => void
  executionOrder: ExecutionOrder
  onExecutionOrderChange: (value: ExecutionOrder) => void
  platformFilter?: Platform
}

export function AccountSelector({
  value,
  onChange,
  executionOrder,
  onExecutionOrderChange,
  platformFilter,
}: AccountSelectorProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedAccountIds, setSelectedAccountIds] = useState<string[]>(value.accountIds || [])

  const filteredPools = platformFilter
    ? mockPools
    : mockPools

  const filteredAccounts = platformFilter
    ? mockAccounts.filter((a) => a.platform === platformFilter)
    : mockAccounts

  const handlePoolChange = (poolId: string) => {
    onChange({
      type: 'pool',
      poolId,
      onlineOnly: value.onlineOnly,
    })
  }

  const handleSourceTypeChange = (type: 'pool' | 'specific') => {
    if (type === 'pool') {
      onChange({
        type: 'pool',
        poolId: value.poolId,
        onlineOnly: value.onlineOnly,
      })
    } else {
      onChange({
        type: 'specific',
        accountIds: selectedAccountIds,
        onlineOnly: value.onlineOnly,
      })
    }
  }

  const handleOnlineOnlyChange = (checked: boolean) => {
    onChange({
      ...value,
      onlineOnly: checked,
    })
  }

  const handleConfirmAccounts = () => {
    onChange({
      type: 'specific',
      accountIds: selectedAccountIds,
      onlineOnly: value.onlineOnly,
    })
    setIsDialogOpen(false)
  }

  const toggleAccountSelection = (accountId: string) => {
    setSelectedAccountIds((prev) =>
      prev.includes(accountId)
        ? prev.filter((id) => id !== accountId)
        : [...prev, accountId]
    )
  }

  const getStatusBadge = (status: AccountStatus) => {
    switch (status) {
      case "online":
        return <Badge variant="success">在线</Badge>
      case "offline":
        return <Badge variant="secondary">离线</Badge>
      case "error":
        return <Badge variant="destructive">异常</Badge>
      case "verification":
        return <Badge variant="warning">需验证</Badge>
      case "restricted":
        return <Badge variant="destructive">被限制</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <Label className="text-base font-medium">选择账号来源</Label>

        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <input
              type="radio"
              id="source-pool"
              name="source-type"
              checked={value.type === 'pool'}
              onChange={() => handleSourceTypeChange('pool')}
              className="mt-1"
            />
            <div className="flex-1 space-y-2">
              <Label htmlFor="source-pool" className="font-normal">
                从号池选择
              </Label>
              {value.type === 'pool' && (
                <>
                  <Select value={value.poolId} onValueChange={handlePoolChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择号池..." />
                    </SelectTrigger>
                    <SelectContent>
                      {filteredPools.map((pool) => (
                        <SelectItem key={pool.id} value={pool.id}>
                          {pool.name} ({pool.accountCount}个账号)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="online-only"
                      checked={value.onlineOnly}
                      onCheckedChange={handleOnlineOnlyChange}
                    />
                    <Label htmlFor="online-only" className="text-sm font-normal">
                      仅使用在线账号 (推荐)
                    </Label>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3">
            <input
              type="radio"
              id="source-specific"
              name="source-type"
              checked={value.type === 'specific'}
              onChange={() => handleSourceTypeChange('specific')}
              className="mt-1"
            />
            <div className="flex-1 space-y-2">
              <Label htmlFor="source-specific" className="font-normal">
                手动选择账号
              </Label>
              {value.type === 'specific' && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    已选择 {selectedAccountIds.length} 个账号
                  </span>
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        选择账号
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>选择账号</DialogTitle>
                        <DialogDescription>
                          选择要执行任务的账号
                        </DialogDescription>
                      </DialogHeader>
                      <div className="max-h-[400px] overflow-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="w-12"></TableHead>
                              <TableHead>账号名称</TableHead>
                              <TableHead>平台</TableHead>
                              <TableHead>状态</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {filteredAccounts.slice(0, 20).map((account) => (
                              <TableRow key={account.id}>
                                <TableCell>
                                  <Checkbox
                                    checked={selectedAccountIds.includes(account.id)}
                                    onCheckedChange={() => toggleAccountSelection(account.id)}
                                  />
                                </TableCell>
                                <TableCell>{account.name}</TableCell>
                                <TableCell>{platformNames[account.platform]}</TableCell>
                                <TableCell>{getStatusBadge(account.status)}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                          取消
                        </Button>
                        <Button onClick={handleConfirmAccounts}>
                          确认选择 ({selectedAccountIds.length})
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t pt-4 space-y-3">
        <Label className="text-base font-medium">执行顺序</Label>
        <RadioGroup value={executionOrder} onValueChange={onExecutionOrderChange}>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="sequential" id="sequential" />
            <Label htmlFor="sequential" className="font-normal">
              顺序执行 <span className="text-muted-foreground text-sm">按账号列表顺序依次执行</span>
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="random" id="random" />
            <Label htmlFor="random" className="font-normal">
              随机执行 <span className="text-muted-foreground text-sm">每次执行时随机打乱账号顺序</span>
            </Label>
          </div>
        </RadioGroup>
      </div>

      <div className="rounded-lg border bg-muted/50 p-3">
        <p className="text-sm text-muted-foreground">
          ℹ️ 任务每次执行时将使用相同的账号列表
        </p>
      </div>
    </div>
  )
}
