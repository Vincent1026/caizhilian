import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Calendar, MapPin, Users, Check, ArrowRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockEvents } from '@/data/mockData'

export default function Events() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('全部')

  const types = ['全部', '会议', '展览', '论坛', '培训']

  const filteredEvents = mockEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === '全部' || event.type === selectedType
    return matchesSearch && matchesType
  })

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            会议活动
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            参加行业会议和活动，拓展人脉，获取最新资讯
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="搜索活动..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-3 bg-white border-gray-200 focus:border-blue-500 text-lg"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {types.map((type) => (
              <Button
                key={type}
                variant={selectedType === type ? "default" : "outline"}
                onClick={() => setSelectedType(type)}
                className={selectedType === type ? "bg-blue-600 hover:bg-blue-700" : ""}
              >
                {type}
              </Button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredEvents.map((event) => (
            <Link key={event.id} to={`/events/${event.id}`}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-gray-200 group">
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                      {event.type}
                    </Badge>
                    <Badge variant={event.isFree ? "default" : "secondary"} className={event.isFree ? "bg-green-600 hover:bg-green-700" : ""}>
                      {event.isFree ? '免费' : `¥${event.price}`}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl mb-3 group-hover:text-blue-600 transition-colors">{event.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {event.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
                      {event.date}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
                      {event.location}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Users className="w-4 h-4 mr-2 flex-shrink-0" />
                      <span>容量: {event.capacity}人</span>
                      <span className="mx-2">|</span>
                      <span>已报名: {event.registered}人</span>
                      <span className="mx-2">|</span>
                      <span className="text-blue-600">剩余 {event.capacity - event.registered} 名额</span>
                    </div>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={(e) => e.preventDefault()}>
                    <ArrowRight className="w-4 h-4 mr-2" />
                    查看详情 & 报名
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
