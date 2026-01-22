'use client'

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Asset } from '@/types'
import { formatFileSize } from '@/lib/asset-utils'

interface AssetPreviewDialogProps {
  assets: Asset[]
  currentIndex: number
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AssetPreviewDialog({
  assets,
  currentIndex: initialIndex,
  open,
  onOpenChange,
}: AssetPreviewDialogProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)

  useEffect(() => {
    setCurrentIndex(initialIndex)
  }, [initialIndex])

  const currentAsset = assets[currentIndex]
  const canGoPrev = currentIndex > 0
  const canGoNext = currentIndex < assets.length - 1

  const handlePrev = () => {
    if (canGoPrev) setCurrentIndex(currentIndex - 1)
  }

  const handleNext = () => {
    if (canGoNext) setCurrentIndex(currentIndex + 1)
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!open) return
      if (e.key === 'ArrowLeft') handlePrev()
      if (e.key === 'ArrowRight') handleNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, currentIndex])

  if (!currentAsset) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>{currentAsset.name}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="relative bg-muted rounded-lg overflow-hidden">
            <img
              src={currentAsset.url || currentAsset.thumbnail}
              alt={currentAsset.name}
              className="w-full max-h-[60vh] object-contain"
            />
            {canGoPrev && (
              <Button
                variant="secondary"
                size="icon"
                className="absolute left-2 top-1/2 -translate-y-1/2"
                onClick={handlePrev}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            )}
            {canGoNext && (
              <Button
                variant="secondary"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2"
                onClick={handleNext}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
          <div className="space-y-2">
            {currentAsset.description && (
              <p className="text-sm text-muted-foreground">{currentAsset.description}</p>
            )}
            <div className="flex flex-wrap gap-4 text-sm">
              {currentAsset.fileSize && (
                <div>
                  <span className="text-muted-foreground">大小: </span>
                  <span>{formatFileSize(currentAsset.fileSize)}</span>
                </div>
              )}
              {currentAsset.dimensions && (
                <div>
                  <span className="text-muted-foreground">尺寸: </span>
                  <span>{currentAsset.dimensions.width} × {currentAsset.dimensions.height}</span>
                </div>
              )}
              {currentAsset.duration && (
                <div>
                  <span className="text-muted-foreground">时长: </span>
                  <span>{currentAsset.duration}秒</span>
                </div>
              )}
            </div>
            {currentAsset.tags && currentAsset.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {currentAsset.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
            <div className="text-xs text-muted-foreground">
              {currentIndex + 1} / {assets.length}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
