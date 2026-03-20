import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, FileText, Download, Calendar, BookOpen, Tag, Lock, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { mockReports } from '@/data/mockData'

export default function ReportDetail() {
  const { id } = useParams<{ id: string }>()
  const report = mockReports.find(r => r.id === id)

  if (!report) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">报告不存在</h2>
          <Link to="/think-tank/reports">
            <Button className="bg-blue-600 hover:bg-blue-700">返回报告列表</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/think-tank/reports" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-8 group">
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          返回报告列表
        </Link>

        {/* Report Header */}
        <Card className="mb-8 border-gray-200">
          <CardHeader className="pb-4">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <Badge variant="outline" className="mb-1">{report.category}</Badge>
                  <p className="text-sm text-gray-500">行业报告</p>
                </div>
              </div>
              <Badge
                variant={report.isFree ? "default" : "secondary"}
                className={`text-base px-4 py-1 ${report.isFree ? "bg-green-600 hover:bg-green-700" : "bg-orange-100 text-orange-700"}`}
              >
                {report.isFree ? (
                  <><CheckCircle className="w-4 h-4 mr-1" />免费</>
                ) : (
                  <><Lock className="w-4 h-4 mr-1" />¥{report.price}</>
                )}
              </Badge>
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900 leading-tight mb-4">
              {report.title}
            </CardTitle>
            <p className="text-lg text-gray-600 leading-relaxed">{report.description}</p>
          </CardHeader>

          <CardContent>
            {/* Meta Info */}
            <div className="grid grid-cols-3 gap-6 py-4 border-y border-gray-100 mb-6">
              <div className="flex items-center space-x-2 text-gray-600">
                <Calendar className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="text-xs text-gray-400">发布日期</p>
                  <p className="font-medium">{report.publishDate}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <BookOpen className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="text-xs text-gray-400">报告页数</p>
                  <p className="font-medium">{report.pages} 页</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <FileText className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="text-xs text-gray-400">文件大小</p>
                  <p className="font-medium">{report.fileSize}</p>
                </div>
              </div>
            </div>

            {/* Download Button */}
            {report.isFree ? (
              <Button className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg">
                <Download className="w-5 h-5 mr-2" />
                免费下载报告
              </Button>
            ) : (
              <div className="space-y-3">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg">
                  <Lock className="w-5 h-5 mr-2" />
                  付费购买（¥{report.price}）
                </Button>
                <p className="text-center text-sm text-gray-500">购买后可永久下载，支持发票</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Report Outline */}
        <Card className="mb-8 border-gray-200">
          <CardHeader>
            <CardTitle className="text-xl flex items-center">
              <Tag className="w-5 h-5 mr-2 text-blue-600" />
              报告目录（示例）
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-gray-700">
              {[
                { chapter: '第一章', title: '行业概述与发展背景' },
                { chapter: '第二章', title: '市场规模与竞争格局分析' },
                { chapter: '第三章', title: '核心技术进展与突破' },
                { chapter: '第四章', title: '主要企业及代表案例' },
                { chapter: '第五章', title: '政策环境与监管动态' },
                { chapter: '第六章', title: '市场机遇与投资建议' },
                { chapter: '附录', title: '数据来源与研究方法说明' },
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3 py-2 border-b border-gray-100 last:border-0">
                  <span className="text-blue-600 font-medium text-sm min-w-[60px]">{item.chapter}</span>
                  <span className="text-gray-700">{item.title}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Related Reports */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">相关报告推荐</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {mockReports
              .filter(r => r.id !== report.id)
              .slice(0, 2)
              .map((r) => (
                <Link key={r.id} to={`/think-tank/reports/${r.id}`}>
                  <Card className="hover:shadow-md transition-shadow cursor-pointer border-gray-200 group">
                    <CardContent className="pt-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                          <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-1">{r.title}</p>
                          <div className="flex items-center justify-between text-sm text-gray-500">
                            <span>{r.publishDate}</span>
                            <Badge variant={r.isFree ? "default" : "secondary"} className={r.isFree ? "bg-green-600 hover:bg-green-700 text-xs" : "text-xs"}>
                              {r.isFree ? '免费' : `¥${r.price}`}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}
