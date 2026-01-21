"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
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
} from "lucide-react"
import { mockAssetLibraries } from "@/lib/mock/data"
import type { AssetType } from "@/types"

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

export default function AssetLibraryDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")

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

  const filteredAssets = library.assets.filter((asset) =>
    searchQuery ? asset.name.toLowerCase().includes(searchQuery.toLowerCase()) : true
  )

  const Icon = assetTypeIcons[library.type]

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
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          添加素材
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="搜索素材名称"
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>素材名称</TableHead>
              {library.type === "image" && <TableHead>预览</TableHead>}
              {library.type === "text" && <TableHead>内容预览</TableHead>}
              {library.type === "video" && <TableHead>时长</TableHead>}
              <TableHead>上传时间</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAssets.map((asset) => (
              <TableRow key={asset.id}>
                <TableCell className="font-medium">{asset.name}</TableCell>
                {library.type === "image" && (
                  <TableCell>
                    <img
                      src={asset.url}
                      alt={asset.name}
                      className="h-12 w-12 rounded object-cover"
                    />
                  </TableCell>
                )}
                {library.type === "text" && (
                  <TableCell className="max-w-md truncate text-muted-foreground">
                    {asset.url}
                  </TableCell>
                )}
                {library.type === "video" && (
                  <TableCell className="text-muted-foreground">
                    -
                  </TableCell>
                )}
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

      <p className="text-sm text-muted-foreground">
        共 {filteredAssets.length} 个素材
      </p>
    </div>
  )
}
