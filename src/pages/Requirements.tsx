import React, { useState } from 'react'
import { Search, Target, ArrowUpCircle, ArrowDownCircle, Calendar, Clock } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockRequirements } from '@/data/mockData'

export default function Requirements() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('全部')
  const [selectedCategory, setSelectedCategory] = useState('全部')

  const types = ['全部', '需求', '供应']
  const categories = ['全部', ...Array.from(new Set(mockRequirements.map(r => r.category)))]

  const filteredRequirements = mockRequirements.filter(req => {
    const matchesSearch = req.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         req.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === '全部' || req.type === selectedType
    const matchesCategory = selectedCategory === '全部' || req.category === selectedCategory
    return matchesSearch && matchesType && matchesCategory
  })

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            需求对接
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            精准匹配供需双方，促进产业链高效协作
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="搜索需求..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-3 bg-white border-gray-200 focus:border-blue-500 text-lg"
            />
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-gray-600 py-1">类型:</span>
              {types.map((type) => (
                <Button
                  key={type}
                  size="sm"
                  variant={selectedType === type ? "default" : "outline"}
                  onClick={() => setSelectedType(type)}
                  className={selectedType === type ? "bg-blue-600 hover:bg-blue-700" : ""}
                >
                  {type}
                </Button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-gray-600 py-1">类别:</span>
              {categories.map((category) => (
                <Button
                  key={category}
                  size="sm"
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "bg-blue-600 hover:bg-blue-700" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Requirements Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredRequirements.map((req) => (
            <Card key={req.id} className="hover:shadow-lg transition-shadow border-gray-200">
              <CardHeader>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center">
                    {req.type === '需求' ? (
                      <ArrowDownCircle className="w-8 h-8 text-blue-600 mr-3" />
                    ) : (
                      <ArrowUpCircle className="w-8 h-8 text-green-600 mr-3" />
                    )}
                    <Badge
                      className={req.type === '需求' ? "bg-blue-100 text-blue-700 hover:bg-blue-100" : "bg-green-100 text-green-700 hover:bg-green-100"}
                    >
                      {req.type}
                    </Badge>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {req.category}
                  </Badge>
                </div>
                <CardTitle className="text-lg mb-2">{req.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {req.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex items-center text-gray-600">
                    <Target className="w-4 h-4 mr-2 flex-shrink-0" />
                    <span className="truncate">{req.organization}</span>
                  </div>
                  {req.deadline && (
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2 flex-shrink-0" />
                      <span>截止日期: {req.deadline}</span>
                    </div>
                  )}
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
                    <span>发布日期: {req.postDate}</span>
                  </div>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  联系对接
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
