import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Calendar, ArrowRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockNews } from '@/data/mockData'

export default function News() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('全部')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const categories = ['全部', '科研突破', '产业动态', '产业应用', '政策标准']

  const allTags = Array.from(new Set(mockNews.flatMap(news => news.tags)))

  const filteredNews = mockNews.filter(news => {
    const matchesSearch = news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         news.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === '全部' || news.category === selectedCategory
    const matchesTag = !selectedTag || news.tags.includes(selectedTag)
    return matchesSearch && matchesCategory && matchesTag
  })

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            行业资讯
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            掌握新材料行业最新动态，洞察产业发展趋势
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="搜索资讯..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-3 bg-white border-gray-200 focus:border-blue-500 text-lg"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-blue-600 hover:bg-blue-700" : ""}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Tag Filter */}
          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-2 items-center">
              <Filter className="w-4 h-4 text-gray-500 mr-2" />
              {allTags.map((tag) => (
                <Badge
                  key={tag}
                  variant={selectedTag === tag ? "default" : "outline"}
                  className={`cursor-pointer ${
                    selectedTag === tag ? "bg-blue-600 hover:bg-blue-700" : ""
                  }`}
                  onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6 text-gray-600">
          找到 {filteredNews.length} 篇资讯
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((news) => (
            <Link key={news.id} to={`/news/${news.id}`}>
              <Card className="hover:shadow-lg transition-shadow border-gray-200 h-full cursor-pointer group">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                      {news.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl mb-3 leading-tight group-hover:text-blue-600 transition-colors">
                    {news.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {news.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {news.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="text-xs cursor-pointer hover:bg-gray-100"
                        onClick={(e) => {
                          e.preventDefault()
                          setSelectedTag(tag)
                        }}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500 pt-3 border-t">
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {news.date}
                    </span>
                    <div className="flex items-center text-blue-600 group-hover:translate-x-1 transition-transform">
                      <span className="mr-1">{news.author}</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* No Results */}
        {filteredNews.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              没有找到相关资讯
            </h3>
            <p className="text-gray-600 mb-4">
              试试调整搜索条件或筛选器
            </p>
            <Button
              onClick={() => {
                setSearchQuery('')
                setSelectedCategory('全部')
                setSelectedTag(null)
              }}
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              清除筛选
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
