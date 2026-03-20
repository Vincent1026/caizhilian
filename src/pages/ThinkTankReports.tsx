import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Download, FileText, Calendar, TrendingUp, ArrowRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockReports } from '@/data/mockData'

export default function ThinkTankReports() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('全部')

  const categories = ['全部', '综合报告', '细分市场', '技术报告', '研究报告']

  const filteredReports = mockReports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === '全部' || report.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            行业报告
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            权威的行业分析报告，为您提供专业的市场洞察
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="搜索报告..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-3 bg-white border-gray-200 focus:border-blue-500 text-lg"
            />
          </div>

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
        </div>

        {/* Reports Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map((report) => (
            <Link key={report.id} to={`/think-tank/reports/${report.id}`}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-gray-200 group">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <FileText className="w-8 h-8 text-blue-600" />
                    <Badge variant={report.isFree ? "default" : "secondary"} className={report.isFree ? "bg-green-600 hover:bg-green-700" : ""}>
                      {report.isFree ? '免费' : `¥${report.price}`}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg mb-3 group-hover:text-blue-600 transition-colors">{report.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {report.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm text-gray-600 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {report.publishDate}
                      </span>
                      <span>{report.pages} 页</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>文件大小: {report.fileSize}</span>
                      <Badge variant="outline" className="text-xs">
                        {report.category}
                      </Badge>
                    </div>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={(e) => e.preventDefault()}>
                    <ArrowRight className="w-4 h-4 mr-2" />
                    查看报告详情
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
