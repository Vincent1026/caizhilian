import React from 'react'
import { TrendingUp, Users, Building2, FileText, Lightbulb, Calendar } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { IndustryTrendChart, CategoryPieChart, BarChart, RadarChart } from '@/components/Charts/IndustryCharts'

export default function DataDashboard() {
  const stats = [
    { icon: <Building2 className="w-6 h-6" />, label: '入驻企业', value: '2,156', change: '+12%', color: 'text-blue-600' },
    { icon: <Users className="w-6 h-6" />, label: '行业专家', value: '583', change: '+8%', color: 'text-green-600' },
    { icon: <Lightbulb className="w-6 h-6" />, label: '技术成果', value: '1,247', change: '+15%', color: 'text-yellow-600' },
    { icon: <FileText className="w-6 h-6" />, label: '行业报告', value: '328', change: '+5%', color: 'text-purple-600' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">数据分析看板</h1>
          <p className="text-gray-600 mt-2">实时掌握行业动态与发展趋势</p>
        </div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    <p className={`text-sm mt-1 ${stat.color}`}>{stat.change} 较上月</p>
                  </div>
                  <div className={`p-3 bg-gray-100 rounded-full ${stat.color}`}>
                    {stat.icon}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 图表区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <IndustryTrendChart />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <CategoryPieChart />
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <BarChart title="地区企业分布" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <RadarChart />
            </CardContent>
          </Card>
        </div>

        {/* 热门领域 */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>热门研究领域</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                { name: '石墨烯', count: 356, trend: 'up' },
                { name: '碳纳米管', count: 284, trend: 'up' },
                { name: '锂电池', count: 256, trend: 'up' },
                { name: '半导体', count: 198, trend: 'down' },
                { name: '超导材料', count: 145, trend: 'up' },
                { name: '生物材料', count: 132, trend: 'up' },
              ].map((field, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg text-center hover:bg-blue-50 transition cursor-pointer">
                  <p className="font-medium">{field.name}</p>
                  <p className="text-2xl font-bold text-blue-600 mt-1">{field.count}</p>
                  <p className={`text-xs mt-1 ${field.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {field.trend === 'up' ? '↑' : '↓'} 热度上升
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 最新动态 */}
        <Card>
          <CardHeader>
            <CardTitle>平台最新动态</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { type: '企业入驻', content: '深圳石墨烯科技正式入驻平台', time: '2小时前' },
                { type: '成果发布', content: '新型锂电池负极材料研发成果发布', time: '5小时前' },
                { type: '活动预告', content: '2026新材料产业峰会即将开幕', time: '1天前' },
                { type: '报告更新', content: '《石墨烯产业发展报告2026》已更新', time: '2天前' },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    {item.type}
                  </span>
                  <span className="flex-1 text-gray-700">{item.content}</span>
                  <span className="text-sm text-gray-500">{item.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}