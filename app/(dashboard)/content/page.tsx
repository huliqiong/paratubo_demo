"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Plus,
  Search,
  Upload,
  Image,
  Video,
  FileText,
  FolderPlus,
  MoreHorizontal,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

// Mock content data
const mockContent = Array.from({ length: 20 }, (_, i) => ({
  id: String(i + 1),
  name: `素材_${String(i + 1).padStart(3, "0")}`,
  type: (["image", "image", "video", "text", "image"] as const)[i % 5],
  description: ["产品图", "生活照", "宣传片", "早安文案", "风景图"][i % 5],
  group: ["产品相关", "生活日常", "节日祝福", "励志文案", "未分组"][i % 5],
  createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
}))

const mockGroups = [
  { id: "1", name: "产品相关", count: 45 },
  { id: "2", name: "生活日常", count: 32 },
  { id: "3", name: "节日祝福", count: 18 },
  { id: "4", name: "励志文案", count: 25 },
  { id: "5", name: "未分组", count: 10 },
]

export default function ContentPage() {
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false)
  const [typeFilter, setTypeFilter] = useState("all")
  const [groupFilter, setGroupFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)

  const pageSize = 12

  const filteredContent = mockContent.filter((item) => {
    if (typeFilter !== "all" && item.type !== typeFilter) return false
    if (groupFilter !== "all" && item.group !== groupFilter) return false
    if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const totalPages = Math.ceil(filteredContent.length / pageSize)
  const paginatedContent = filteredContent.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  const toggleSelect = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "image":
        return <Image className="h-8 w-8 text-blue-500" />
      case "video":
        return <Video className="h-8 w-8 text-purple-500" />
      case "text":
        return <FileText className="h-8 w-8 text-green-500" />
      default:
        return null
    }
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">内容库</h1>
          <p className="text-muted-foreground">管理养号素材和内容模板</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Upload className="mr-2 h-4 w-4" />
                上传素材
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>上传素材</DialogTitle>
                <DialogDescription>上传图片、视频或创建文案素材</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>素材类型</Label>
                  <RadioGroup defaultValue="image" className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="image" id="image" />
                      <Label htmlFor="image">图片</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="video" id="video" />
                      <Label htmlFor="video">视频</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="text" id="text" />
                      <Label htmlFor="text">文案</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label>上传文件</Label>
                  <div className="rounded-lg border-2 border-dashed p-8 text-center">
                    <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">
                      将文件拖拽到此处，或{" "}
                      <span className="text-primary">点击上传</span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      支持 jpg/png/gif，单个最大 10MB
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="group">分组</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="选择分组" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockGroups.map((group) => (
                        <SelectItem key={group.id} value={group.id}>
                          {group.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsUploadDialogOpen(false)}>
                  取消
                </Button>
                <Button onClick={() => setIsUploadDialogOpen(false)}>确认上传</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <FolderPlus className="mr-2 h-4 w-4" />
            新建分组
          </Button>
        </div>
      </div>

      {/* Tabs and Filters */}
      <div className="flex items-center justify-between">
        <Tabs value={typeFilter} onValueChange={setTypeFilter}>
          <TabsList>
            <TabsTrigger value="all">全部</TabsTrigger>
            <TabsTrigger value="image">图片</TabsTrigger>
            <TabsTrigger value="video">视频</TabsTrigger>
            <TabsTrigger value="text">文案</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-4">
          <Select value={groupFilter} onValueChange={setGroupFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="分组" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部分组</SelectItem>
              {mockGroups.map((group) => (
                <SelectItem key={group.id} value={group.name}>
                  {group.name} ({group.count})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="搜索素材名称"
              className="w-48 pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {paginatedContent.map((item) => (
          <Card
            key={item.id}
            className={`cursor-pointer transition-colors ${
              selectedItems.includes(item.id) ? "ring-2 ring-primary" : ""
            }`}
            onClick={() => toggleSelect(item.id)}
          >
            <CardContent className="p-3">
              <div className="mb-2 flex aspect-square items-center justify-center rounded-lg bg-muted">
                {getTypeIcon(item.type)}
              </div>
              <div className="space-y-1">
                <p className="truncate text-sm font-medium">{item.name}</p>
                <p className="truncate text-xs text-muted-foreground">{item.description}</p>
              </div>
              <Checkbox
                checked={selectedItems.includes(item.id)}
                className="mt-2"
                onClick={(e) => e.stopPropagation()}
                onCheckedChange={() => toggleSelect(item.id)}
              />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination and Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            已选 {selectedItems.length} 项
          </span>
          {selectedItems.length > 0 && (
            <>
              <Button variant="outline" size="sm">
                移动到分组
              </Button>
              <Button variant="outline" size="sm" className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                删除
              </Button>
            </>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm">
            {currentPage} / {totalPages || 1}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages || totalPages === 0}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
