"use client"

import { useState, useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  ChevronLeft,
  Plus,
  Search,
  Trash2,
  Download,
  Image,
  FileText,
  Video,
  LayoutGrid,
  LayoutList,
} from "lucide-react"
import { mockAssetLibraries } from "@/lib/mock/data"
import type { AssetType, Asset } from "@/types"
import { AssetGrid } from "@/components/asset/asset-grid"
import { AssetPreviewDialog } from "@/components/asset/asset-preview-dialog"
import { filterAssetsByTags } from "@/lib/asset-utils"

const assetTypeIcons: Record<AssetType, typeof Image> = {
  image: Image,
  text: FileText,
  video: Video,
}

const assetTypeNames: Record<AssetType, string> = {
  image: "图片",
  text: "文案",
  video: "视频",
}

type ViewMode = 'table' | 'grid'

export default function AssetLibraryDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [previewAsset, setPreviewAsset] = useState<Asset | null>(null)

  const library = mockAssetLibraries.find((lib) => lib.id === params.id)

  if (!library) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">素材库不存在</p>
        <Button asChild className="mt-4">
          <Link href="/asset-libraries">返回列表</Link>
        </Button>
      </div>
    )
  }

  // Get all unique tags
  const allTags = useMemo(() => {
    const tags = new Set<string>()
    library.assets.forEach(asset => {
      asset.tags?.forEach(tag => tags.add(tag))
    })
    return Array.from(tags)
  }, [library.assets])

  // Filter assets
  const filteredAssets = useMemo(() => {
    let assets = library.assets

    // Filter by search query
    if (searchQuery) {
      assets = assets.filter(asset =>
        asset.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Filter by tags
    if (selectedTags.length > 0) {
      assets = filterAssetsByTags(assets, selectedTags)
    }

    return assets
  }, [library.assets, searchQuery, selectedTags])

  const Icon = assetTypeIcons[library.type]

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(filteredAssets.map(a => a.id)))
    } else {
      setSelectedIds(new Set())
    }
  }

  const handleSelectAsset = (assetId: string, selected: boolean) => {
    const newSelected = new Set(selectedIds)
    if (selected) {
      newSelected.add(assetId)
    } else {
      newSelected.delete(assetId)
    }
    setSelectedIds(newSelected)
  }

  const handleAssetClick = (asset: Asset) => {
    if (library.type === 'image') {
      setPreviewAsset(asset)
    }
  }

  const handleBatchDelete = () => {
    // TODO: Implement batch delete
    console.log('Delete assets:', Array.from(selectedIds))
  }

  const handleBatchDownload = () => {
    // TODO: Implement batch download
    console.log('Download assets:', Array.from(selectedIds))
  }

  const previewIndex = previewAsset ? filteredAssets.findIndex(a => a.id === previewAsset.id) : -1

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/asset-libraries">
            <ChevronLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <Icon className="h-5 w-5 text-muted-foreground" />
            <h1 className="text-2xl font-bold">{library.name}</h1>
            <Badge variant="outline">{assetTypeNames[library.type]}</Badge>
          </div>
          <p className="text-muted-foreground">
            共 {library.assets.length} 个素材 · {library.usedByTasks} 个任务使用
          </p>
          {library.description && (
            <p className="text-sm text-muted-foreground">{library.description}</p>
          )}
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          添加素材
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="搜索素材名称"
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        {allTags.length > 0 && (
          <Select
            value={selectedTags[0] || "all"}
            onValueChange={(value) => setSelectedTags(value === "all" ? [] : [value])}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="筛选标签" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部标签</SelectItem>
              {allTags.map(tag => (
                <SelectItem key={tag} value={tag}>{tag}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
        <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as ViewMode)}>
          <TabsList>
            <TabsTrigger value="grid">
              <LayoutGrid className="h-4 w-4" />
            </TabsTrigger>
            <TabsTrigger value="table">
              <LayoutList className="h-4 w-4" />
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {viewMode === 'grid' ? (
        <AssetGrid
          assets={filteredAssets}
          type={library.type}
          selectedIds={selectedIds}
          onSelectAsset={handleSelectAsset}
          onAssetClick={handleAssetClick}
        />
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedIds.size === filteredAssets.length && filteredAssets.length > 0}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>素材名称</TableHead>
                {library.type === "image" && <TableHead>预览</TableHead>}
                {library.type === "text" && <TableHead>内容预览</TableHead>}
                {library.type === "video" && <TableHead>时长</TableHead>}
                <TableHead>标签</TableHead>
                <TableHead>上传时间</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAssets.map((asset) => (
                <TableRow key={asset.id}>
                  <TableCell>
                    <Checkbox
                      checked={selectedIds.has(asset.id)}
                      onCheckedChange={(checked) => handleSelectAsset(asset.id, checked as boolean)}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{asset.name}</TableCell>
                  {library.type === "image" && (
                    <TableCell>
                      <img
                        src={asset.thumbnail || asset.url}
                        alt={asset.name}
                        className="h-12 w-12 rounded object-cover cursor-pointer"
                        onClick={() => handleAssetClick(asset)}
                      />
                    </TableCell>
                  )}
                  {library.type === "text" && (
                    <TableCell className="max-w-md truncate text-muted-foreground">
                      {asset.description || asset.url}
                    </TableCell>
                  )}
                  {library.type === "video" && (
                    <TableCell className="text-muted-foreground">
                      {asset.duration ? `${asset.duration}秒` : '-'}
                    </TableCell>
                  )}
                  <TableCell>
                    {asset.tags && asset.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {asset.tags.slice(0, 2).map(tag => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(asset.createdAt).toLocaleString("zh-CN")}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {selectedIds.size > 0 && (
            <>
              <span className="text-sm text-muted-foreground">
                已选 {selectedIds.size} 项
              </span>
              <Button variant="outline" size="sm" onClick={handleBatchDelete}>
                <Trash2 className="mr-2 h-4 w-4" />
                批量删除
              </Button>
              <Button variant="outline" size="sm" onClick={handleBatchDownload}>
                <Download className="mr-2 h-4 w-4" />
                批量下载
              </Button>
            </>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          共 {filteredAssets.length} 个素材
        </p>
      </div>

      {previewAsset && (
        <AssetPreviewDialog
          assets={filteredAssets}
          currentIndex={previewIndex}
          open={!!previewAsset}
          onOpenChange={(open) => !open && setPreviewAsset(null)}
        />
      )}
    </div>
  )
}
