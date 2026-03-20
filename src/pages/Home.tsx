import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, TrendingUp, Database, Users, Calendar, Target, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockNews, mockEvents } from '@/data/mockData'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 bg-gradient-to-br from-blue-50 via-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-100">
              一站式新材料推广服务平台
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              材智链
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              连接产业链上下游，推动新材料产业创新发展
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-base">
                  立即注册
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="text-base border-blue-600 text-blue-600 hover:bg-blue-50">
                  了解更多
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {[
              { label: '入驻企业', value: '2000+' },
              { label: '行业专家', value: '500+' },
              { label: '成果转化', value: '1000+' },
              { label: '服务用户', value: '50000+' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              核心服务
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              为新材料企业提供全方位的专业服务，助力企业快速发展
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <TrendingUp className="w-8 h-8 text-blue-600" />,
                title: '行业报告',
                description: '提供权威的行业分析报告，帮助企业把握市场趋势',
                path: '/think-tank/reports'
              },
              {
                icon: <Database className="w-8 h-8 text-blue-600" />,
                title: '智库服务',
                description: '汇聚企业、成果、专家资源，构建行业知识库',
                path: '/think-tank'
              },
              {
                icon: <Target className="w-8 h-8 text-blue-600" />,
                title: '需求对接',
                description: '精准匹配供需双方，促进产业链高效协作',
                path: '/requirements'
              },
              {
                icon: <Calendar className="w-8 h-8 text-blue-600" />,
                title: '会议活动',
                description: '举办行业会议和培训，搭建交流合作平台',
                path: '/events'
              },
              {
                icon: <Users className="w-8 h-8 text-blue-600" />,
                title: '专家咨询',
                description: '邀请行业专家提供专业咨询和技术指导',
                path: '/think-tank/experts'
              },
              {
                icon: <CheckCircle className="w-8 h-8 text-blue-600" />,
                title: '成果转化',
                description: '促进科研成果转化，推动产业技术创新',
                path: '/think-tank/achievements'
              }
            ].map((service, index) => (
              <Link key={index} to={service.path}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-gray-200">
                  <CardHeader>
                    <div className="mb-3">{service.icon}</div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                最新资讯
              </h2>
              <p className="text-gray-600">掌握行业动态，洞察发展趋势</p>
            </div>
            <Link to="/news">
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                查看更多
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockNews.slice(0, 3).map((news) => (
              <Link key={news.id} to={`/news/${news.id}`}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-gray-200">
                  <CardHeader>
                    <Badge className="w-fit mb-3 bg-blue-100 text-blue-700 hover:bg-blue-100">
                      {news.category}
                    </Badge>
                    <CardTitle className="text-lg mb-2">{news.title}</CardTitle>
                    <CardDescription className="text-sm">
                      {news.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{news.author}</span>
                      <span>{news.date}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                即将开始
              </h2>
              <p className="text-gray-600">精彩活动，不容错过</p>
            </div>
            <Link to="/events">
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                全部活动
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {mockEvents.slice(0, 2).map((event) => (
              <Link key={event.id} to={`/events/${event.id}`}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-gray-200">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-3">
                      <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                        {event.type}
                      </Badge>
                      <Badge variant={event.isFree ? "default" : "secondary"} className={event.isFree ? "bg-green-600 hover:bg-green-700" : ""}>
                        {event.isFree ? '免费' : `¥${event.price}`}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl mb-2">{event.title}</CardTitle>
                    <CardDescription className="text-base">
                      {event.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        {event.date}
                      </div>
                      <div>地点：{event.location}</div>
                      <div className="flex justify-between mt-3 pt-3 border-t">
                        <span>已报名: {event.registered}/{event.capacity}</span>
                        <span className="text-blue-600">剩余 {event.capacity - event.registered} 名额</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            开启新材料产业新篇章
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            加入材智链，与行业精英共同探索新材料产业的无限可能
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-base">
                立即注册
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-base">
                联系我们
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
