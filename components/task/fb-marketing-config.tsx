"use client"

import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { FBNurturingConfigComponent } from "./fb-nurturing-config"
import { mockAssetLibraries } from "@/lib/mock/data"
import type { FBMarketingConfig } from "@/types"

interface FBMarketingConfigProps {
  value: FBMarketingConfig
  onChange: (value: FBMarketingConfig) => void
}

export function FBMarketingConfigComponent({ value, onChange }: FBMarketingConfigProps) {
  return (
    <div className="space-y-6">
      <FBNurturingConfigComponent
        value={{ intensity: value.intensity, actions: value.actions }}
        onChange={(config) => onChange({ ...value, ...config })}
      />

      <div className="border-t pt-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-base font-medium">病毒式营销</Label>
            <p className="text-sm text-muted-foreground">在公开群组发布营销内容</p>
          </div>
          <Switch
            checked={value.viralPost.enabled}
            onCheckedChange={(enabled) =>
              onChange({
                ...value,
                viralPost: { ...value.viralPost, enabled },
              })
            }
          />
        </div>

        {value.viralPost.enabled && (
          <div className="space-y-4 rounded-lg border p-4">
            <div className="space-y-2">
              <Label>发帖数量</Label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  min={1}
                  value={value.viralPost.count.min}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      viralPost: {
                        ...value.viralPost,
                        count: { ...value.viralPost.count, min: parseInt(e.target.value, 10) || 1 },
                      },
                    })
                  }
                  className="w-20"
                />
                <span className="text-sm text-muted-foreground">-</span>
                <Input
                  type="number"
                  min={1}
                  value={value.viralPost.count.max}
                  onChange={(e) =>
                    onChange({
                      ...value,
                      viralPost: {
                        ...value.viralPost,
                        count: { ...value.viralPost.count, max: parseInt(e.target.value, 10) || 1 },
                      },
                    })
                  }
                  className="w-20"
                />
                <span className="text-sm text-muted-foreground">条/账号</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label>目标公开群组</Label>
              <Textarea
                placeholder="每行一个群组链接或ID"
                value={value.viralPost.publicGroups.join("\n")}
                onChange={(e) =>
                  onChange({
                    ...value,
                    viralPost: {
                      ...value.viralPost,
                      publicGroups: e.target.value.split("\n").filter((g) => g.trim()),
                    },
                  })
                }
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label>素材库</Label>
              <Select
                value={value.viralPost.assetLibraryId}
                onValueChange={(id) =>
                  onChange({
                    ...value,
                    viralPost: { ...value.viralPost, assetLibraryId: id },
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="选择素材库" />
                </SelectTrigger>
                <SelectContent>
                  {mockAssetLibraries.map((lib) => (
                    <SelectItem key={lib.id} value={lib.id}>
                      {lib.name} ({lib.assets.length} 个素材)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
