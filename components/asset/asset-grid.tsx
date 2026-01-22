'use client'

import type { Asset, AssetType } from '@/types'
import { AssetCard } from './asset-card'

interface AssetGridProps {
  assets: Asset[]
  type: AssetType
  selectedIds?: Set<string>
  onSelectAsset?: (assetId: string, selected: boolean) => void
  onAssetClick?: (asset: Asset) => void
}

export function AssetGrid({ assets, type, selectedIds, onSelectAsset, onAssetClick }: AssetGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {assets.map((asset) => (
        <AssetCard
          key={asset.id}
          asset={asset}
          type={type}
          selected={selectedIds?.has(asset.id)}
          onSelect={onSelectAsset ? (selected) => onSelectAsset(asset.id, selected) : undefined}
          onClick={onAssetClick ? () => onAssetClick(asset) : undefined}
        />
      ))}
    </div>
  )
}
