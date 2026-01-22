import { Image, Video, FileText, type LucideIcon } from 'lucide-react'
import type { Asset, AssetType } from '@/types'

export function getAssetIcon(type: AssetType): LucideIcon {
  switch (type) {
    case 'image':
      return Image
    case 'video':
      return Video
    case 'text':
      return FileText
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`
}

export function getAssetThumbnail(asset: Asset): string {
  return asset.thumbnail || asset.url || '/placeholder.png'
}

export function filterAssetsByTags(assets: Asset[], tags: string[]): Asset[] {
  if (tags.length === 0) return assets
  return assets.filter(asset =>
    asset.tags?.some(tag => tags.includes(tag))
  )
}
