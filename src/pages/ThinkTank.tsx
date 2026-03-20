import React from 'react'
import { Link } from 'react-router-dom'
import { FileText, Building, Award, User, ArrowRight } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockReports, mockCompanies, mockAchievements, mockExperts } from '@/data/mockData'

export default function ThinkTank() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            智库服务
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            汇聚行业报告、企业库、成果库、专家库，为新材料产业提供专业智库服务
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Link to="/think-tank/reports">
            <Card className="h-full hover:shadow-lg transition-all border-2 hover:border-blue-500 cursor-pointer">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <FileText className="w-12 h-12 text-blue-600" />
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                    {mockReports.length} 份报告
                  </Badge>
                </div>
                <CardTitle className="text-2xl mb-3">行业报告</CardTitle>
                <CardDescription className="text-base">
                  权威的行业分析报告，包括市场分析、技术趋势、政策解读等，为企业决策提供有力支持
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-blue-600 font-medium">
                  查看全部报告
                  <ArrowRight className="ml-2 w-5 h-5" />
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/think-tank/companies">
            <Card className="h-full hover:shadow-lg transition-all border-2 hover:border-blue-500 cursor-pointer">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Building className="w-12 h-12 text-blue-600" />
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                    {mockCompanies.length} 家企业
                  </Badge>
                </div>
                <CardTitle className="text-2xl mb-3">企业库</CardTitle>
                <CardDescription className="text-base">
                  汇聚新材料行业优秀企业信息，包括企业简介、主营业务、技术优势等
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-blue-600 font-medium">
                  查看全部企业
                  <ArrowRight className="ml-2 w-5 h-5" />
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/think-tank/achievements">
            <Card className="h-full hover:shadow-lg transition-all border-2 hover:border-blue-500 cursor-pointer">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Award className="w-12 h-12 text-blue-600" />
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                    {mockAchievements.length} 项成果
                  </Badge>
                </div>
                <CardTitle className="text-2xl mb-3">成果库</CardTitle>
                <CardDescription className="text-base">
                  收录行业技术创新成果、专利技术、优秀产品等，促进成果转化和技术推广
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-blue-600 font-medium">
                  查看全部成果
                  <ArrowRight className="ml-2 w-5 h-5" />
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/think-tank/experts">
            <Card className="h-full hover:shadow-lg transition-all border-2 hover:border-blue-500 cursor-pointer">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <User className="w-12 h-12 text-blue-600" />
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                    {mockExperts.length} 位专家
                  </Badge>
                </div>
                <CardTitle className="text-2xl mb-3">专家库</CardTitle>
                <CardDescription className="text-base">
                  汇聚新材料领域权威专家信息，提供专业咨询、技术指导等服务
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-blue-600 font-medium">
                  查看全部专家
                  <ArrowRight className="ml-2 w-5 h-5" />
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Quick Preview */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            热门推荐
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Hot Report */}
            <Link to={`/think-tank/reports/${mockReports[0].id}`}>
              <Card className="h-full border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <CardHeader>
                  <Badge className="w-fit mb-3 bg-orange-100 text-orange-700 hover:bg-orange-100">
                    热门报告
                  </Badge>
                  <CardTitle className="text-lg mb-2 group-hover:text-blue-600 transition-colors">
                    {mockReports[0].title}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {mockReports[0].description.substring(0, 60)}...
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{mockReports[0].pages} 页</span>
                    <Badge variant={mockReports[0].isFree ? "default" : "secondary"} className={mockReports[0].isFree ? "bg-green-600 hover:bg-green-700" : ""}>
                      {mockReports[0].isFree ? '免费' : `¥${mockReports[0].price}`}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Hot Company */}
            <Link to={`/think-tank/companies/${mockCompanies[0].id}`}>
              <Card className="h-full border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <CardHeader>
                  <Badge className="w-fit mb-3 bg-orange-100 text-orange-700 hover:bg-orange-100">
                    精选企业
                  </Badge>
                  <CardTitle className="text-lg mb-2 group-hover:text-blue-600 transition-colors">
                    {mockCompanies[0].name}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {mockCompanies[0].industry} · {mockCompanies[0].scale}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1">
                    {mockCompanies[0].tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>

            {/* Hot Achievement */}
            <Link to={`/think-tank/achievements/${mockAchievements[0].id}`}>
              <Card className="h-full border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <CardHeader>
                  <Badge className="w-fit mb-3 bg-orange-100 text-orange-700 hover:bg-orange-100">
                    创新成果
                  </Badge>
                  <CardTitle className="text-lg mb-2 group-hover:text-blue-600 transition-colors">
                    {mockAchievements[0].title.substring(0, 20)}...
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {mockAchievements[0].type} · {mockAchievements[0].organization}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge variant="outline" className={mockAchievements[0].status === '已认证' ? "text-green-600 border-green-600" : "text-orange-600 border-orange-600"}>
                    {mockAchievements[0].status}
                  </Badge>
                </CardContent>
              </Card>
            </Link>

            {/* Hot Expert */}
            <Link to={`/think-tank/experts/${mockExperts[0].id}`}>
              <Card className="h-full border-gray-200 hover:shadow-md transition-shadow cursor-pointer group">
                <CardHeader>
                  <Badge className="w-fit mb-3 bg-orange-100 text-orange-700 hover:bg-orange-100">
                    专家推荐
                  </Badge>
                  <CardTitle className="text-lg mb-2 group-hover:text-blue-600 transition-colors">
                    {mockExperts[0].name}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {mockExperts[0].title} · {mockExperts[0].organization}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">评分</span>
                    <span className="text-yellow-500 font-medium">
                      ★ {mockExperts[0].rating.toFixed(1)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
