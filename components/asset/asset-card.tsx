'use client'

import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import type { Asset, AssetType } from '@/types'
import { getAssetIcon, getAssetThumbnail, formatFileSize } from '@/lib/asset-utils'

interface AssetCardProps {
  asset: Asset
  type: AssetType
  selected?: boolean
  onSelect?: (selected: boolean) => void
  onClick?: () => void
}

export function AssetCard({ asset, type, selected, onSelect, onClick }: AssetCardProps) {
  const Icon = getAssetIcon(type)
  const thumbnail = getAssetThumbnail(asset)

  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
      <div className="relative aspect-square bg-muted" onClick={onClick}>
        {type === 'image' ? (
          <img
            src={thumbnail}
            alt={asset.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Icon className="w-16 h-16 text-muted-foreground" />
          </div>
        )}
        {selected && (
          <div className="absolute inset-0 bg-primary/10 border-2 border-primary" />
        )}
      </div>
      <div className="p-3 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">{asset.name}</p>
            {asset.description && (
              <p className="text-xs text-muted-foreground truncate">{asset.description}</p>
            )}
          </div>
          {onSelect && (
            <Checkbox
              checked={selected}
              onCheckedChange={onSelect}
              onClick={(e) => e.stopPropagation()}
            />
          )}
        </div>
        {asset.tags && asset.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {asset.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
        {asset.fileSize && (
          <p className="text-xs text-muted-foreground">{formatFileSize(asset.fileSize)}</p>
        )}
      </div>
    </Card>
  )
}
