import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, User, Star, MapPin, Briefcase, Award } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockExperts } from '@/data/mockData'

export default function ThinkTankExperts() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredExperts = mockExperts.filter(expert => {
    const matchesSearch = expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         expert.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         expert.expertise.some(e => e.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesSearch
  })

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            专家库
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            汇聚新材料领域权威专家，提供专业咨询服务
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="搜索专家姓名、研究领域..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-3 bg-white border-gray-200 focus:border-blue-500 text-lg"
            />
          </div>
        </div>

        {/* Experts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExperts.map((expert) => (
            <Link key={expert.id} to={`/think-tank/experts/${expert.id}`}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-gray-200 group">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                      {expert.name[0]}
                    </div>
                    <div className="flex items-center bg-yellow-50 px-3 py-1 rounded-full">
                      <Star className="w-4 h-4 text-yellow-500 mr-1 fill-current" />
                      <span className="text-sm font-medium text-yellow-700">
                        {expert.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                  <CardTitle className="text-xl mb-1 group-hover:text-blue-600 transition-colors">{expert.name}</CardTitle>
                  <p className="text-sm text-blue-600 font-medium mb-2">{expert.title}</p>
                  <p className="text-sm text-gray-600 mb-3">{expert.organization}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {expert.bio}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="mb-3">
                    <div className="flex items-center mb-2 text-sm font-medium text-gray-700">
                      <Briefcase className="w-4 h-4 mr-2" />
                      专业领域
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {expert.expertise.map((skill) => (
                        <Badge key={skill} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={(e) => e.preventDefault()}>
                    <Award className="w-4 h-4 mr-2" />
                    查看详情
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
