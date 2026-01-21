"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Image, FileText, Video } from "lucide-react"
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

export default function AssetLibrariesPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredLibraries = mockAssetLibraries.filter((lib) =>
    searchQuery ? lib.name.toLowerCase().includes(searchQuery.toLowerCase()) : true
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">素材库</h1>
          <p className="text-muted-foreground">管理营销素材和内容资源</p>
        </div>
        <Button asChild>
          <Link href="/asset-libraries/create">
            <Plus className="mr-2 h-4 w-4" />
            创建素材库
          </Link>
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="搜索素材库名称"
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>名称</TableHead>
              <TableHead>类型</TableHead>
              <TableHead>素材数量</TableHead>
              <TableHead>使用任务</TableHead>
              <TableHead>更新时间</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLibraries.map((lib) => {
              const Icon = assetTypeIcons[lib.type]
              return (
                <TableRow
                  key={lib.id}
                  className="cursor-pointer"
                  onClick={() => window.location.href = `/asset-libraries/${lib.id}`}
                >
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      {lib.name}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{assetTypeNames[lib.type]}</Badge>
                  </TableCell>
                  <TableCell>{lib.assets.length}</TableCell>
                  <TableCell>{lib.usedByTasks}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(lib.updatedAt).toLocaleString("zh-CN")}
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>

      <p className="text-sm text-muted-foreground">
        共 {filteredLibraries.length} 个素材库
      </p>
    </div>
  )
}
