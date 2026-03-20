import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Award, CheckCircle, Clock, Tag } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockAchievements } from '@/data/mockData'

export default function ThinkTankAchievements() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('全部')
  const [selectedStatus, setSelectedStatus] = useState('全部')

  const types = ['全部', '专利', '技术', '产品']
  const statuses = ['全部', '已认证', '待认证']

  const filteredAchievements = mockAchievements.filter(achievement => {
    const matchesSearch = achievement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         achievement.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === '全部' || achievement.type === selectedType
    const matchesStatus = selectedStatus === '全部' || achievement.status === selectedStatus
    return matchesSearch && matchesType && matchesStatus
  })

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            成果库
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            汇聚行业技术创新成果，促进成果转化
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="搜索成果..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-3 bg-white border-gray-200 focus:border-blue-500 text-lg"
            />
          </div>

          <div className="space-y-2">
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
              <span className="text-sm text-gray-600 py-1">状态:</span>
              {statuses.map((status) => (
                <Button
                  key={status}
                  size="sm"
                  variant={selectedStatus === status ? "default" : "outline"}
                  onClick={() => setSelectedStatus(status)}
                  className={selectedStatus === status ? "bg-blue-600 hover:bg-blue-700" : ""}
                >
                  {status}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAchievements.map((achievement) => (
            <Link key={achievement.id} to={`/think-tank/achievements/${achievement.id}`}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-gray-200 group">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <Award className="w-8 h-8 text-blue-600" />
                    <Badge
                      variant={achievement.status === '已认证' ? "default" : "secondary"}
                      className={achievement.status === '已认证' ? "bg-green-600 hover:bg-green-700" : ""}
                    >
                      {achievement.status === '已认证' ? (
                        <>
                          <CheckCircle className="w-3 h-3 mr-1" />
                          已认证
                        </>
                      ) : (
                        <>
                          <Clock className="w-3 h-3 mr-1" />
                          待认证
                        </>
                      )}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg mb-3 group-hover:text-blue-600 transition-colors">{achievement.title}</CardTitle>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {achievement.description}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">类型</span>
                      <Badge variant="outline" className="text-xs">
                        {achievement.type}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">所属机构</span>
                      <span className="font-medium">{achievement.organization}</span>
                    </div>
                    <div className="flex items-center justify-between text-gray-600 pt-2 border-t">
                      <span>发布日期</span>
                      <span>{achievement.date}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
