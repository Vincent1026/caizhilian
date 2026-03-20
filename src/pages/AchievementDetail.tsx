import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Users, Calendar, Award, Building2, Download, Share2, Bookmark, CheckCircle, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { mockAchievements } from '@/data/mockData'

export default function AchievementDetail() {
  const { id } = useParams<{ id: string }>()
  const achievement = mockAchievements.find(a => a.id === id)

  if (!achievement) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">成果不存在</h1>
          <Link to="/think-tank/achievements">
            <Button>返回成果库</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-24">
        {/* 返回按钮 */}
        <Link to="/think-tank/achievements">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回成果库
          </Button>
        </Link>

        {/* 成果头部 */}
        <Card className="mb-8 border-none shadow-lg">
          <CardContent className="p-8">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                {achievement.category}
              </Badge>
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                <CheckCircle className="w-3 h-3 mr-1" />
                已转化
              </Badge>
              <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">
                <Award className="w-3 h-3 mr-1" />
                重点项目
              </Badge>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {achievement.title}
            </h1>

            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              {achievement.description}
            </p>

            {/* 基本信息 */}
            <div className="grid md:grid-cols-3 gap-4 mb-6 pb-6 border-b">
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <div className="font-medium text-gray-900">研发团队</div>
                  <div className="text-sm text-gray-600">{achievement.author}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <div className="font-medium text-gray-900">所属机构</div>
                  <div className="text-sm text-gray-600">清华大学材料学院</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <div className="font-medium text-gray-900">完成时间</div>
                  <div className="text-sm text-gray-600">{achievement.date}</div>
                </div>
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="flex flex-wrap gap-2">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Download className="w-4 h-4 mr-2" />
                下载成果资料
              </Button>
              <Button variant="outline">
                <Bookmark className="w-4 h-4 mr-2" />
                收藏成果
              </Button>
              <Button variant="outline">
                <Share2 className="w-4 h-4 mr-2" />
                分享
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 成果信息 */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* 技术指标 */}
          <Card className="border-none shadow-md">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
                技术指标
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-gray-500 mb-1">技术水平</div>
                  <div className="text-gray-900 font-medium">国际先进</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">技术成熟度</div>
                  <div className="text-gray-900 font-medium">TRL 8级</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">专利数量</div>
                  <div className="text-gray-900 font-medium">发明专利5项</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">论文发表</div>
                  <div className="text-gray-900 font-medium">SCI论文12篇</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 应用领域 */}
          <Card className="border-none shadow-md">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">应用领域</h3>
              <div className="space-y-2">
                {['航空航天', '汽车制造', '电子信息', '新能源', '医疗器械'].map((field, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-gray-700">{field}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 市场价值 */}
          <Card className="border-none shadow-md">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">市场价值</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-gray-500 mb-1">市场前景</div>
                  <div className="text-gray-900 font-medium">市场规模百亿级</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">投资规模</div>
                  <div className="text-gray-900 font-medium">已完成A轮融资</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">转化方式</div>
                  <div className="text-gray-900 font-medium">技术许可、合作开发</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">合作企业</div>
                  <div className="text-gray-900 font-medium">多家行业头部企业</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 成果详情 */}
        <Card className="border-none shadow-md mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">成果介绍</h2>
            <div className="space-y-6 text-gray-700 leading-8">
              <p>
                本项目针对{achievement.category}领域的关键技术难题，历经5年攻关，成功研发出具有自主知识产权的{achievement.title}。该成果在性能指标、工艺稳定性、成本控制等方面均达到国际先进水平。
              </p>

              <h3 className="text-xl font-bold text-gray-900">技术特点</h3>
              <ul className="list-disc list-inside space-y-2">
                <li>创新性的材料配方设计，大幅提升材料性能</li>
                <li>优化的制备工艺，生产效率提高50%以上</li>
                <li>绿色环保的生产方式，符合可持续发展要求</li>
                <li>成本优势明显，较同类产品降低30%以上</li>
              </ul>

              <h3 className="text-xl font-bold text-gray-900">创新点</h3>
              <ul className="list-disc list-inside space-y-2">
                <li>首次提出XX材料的复合改性新方法</li>
                <li>开发了XX工艺，解决了长期困扰行业的难题</li>
                <li>建立了XX材料性能评价体系，填补国内空白</li>
              </ul>

              <h3 className="text-xl font-bold text-gray-900">应用前景</h3>
              <p>
                该成果已成功应用于航空航天、汽车制造等多个领域，产品性能稳定，客户反馈良好。随着新能源汽车、5G通信等产业的快速发展，市场需求将持续增长，预计未来3年内可实现规模化产业化，年产值有望达到数亿元。
              </p>
            </div>
          </CardContent>
        </Card>

        {/* 知识产权 */}
        <Card className="border-none shadow-md mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Award className="w-5 h-5 mr-2 text-blue-600" />
              知识产权
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { type: '发明专利', name: '一种XX材料的制备方法', status: '已授权' },
                { type: '发明专利', name: 'XX材料的应用技术', status: '已授权' },
                { type: '发明专利', name: 'XX复合材料的改性方法', status: '实质审查' },
                { type: '实用新型', name: 'XX材料的加工设备', status: '已授权' }
              ].map((ip, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 text-xs">
                      {ip.type}
                    </Badge>
                    <Badge className={ip.status === '已授权' ? "bg-green-100 text-green-700 hover:bg-green-100" : "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"} text-xs>
                      {ip.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-700 font-medium">{ip.name}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 相关成果 */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">相关成果</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {mockAchievements.filter(a => a.id !== id).slice(0, 2).map(relatedAchievement => (
              <Link key={relatedAchievement.id} to={`/think-tank/achievements/${relatedAchievement.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <Badge className="mb-3 bg-blue-100 text-blue-700 hover:bg-blue-100 text-xs">
                      {relatedAchievement.category}
                    </Badge>
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      {relatedAchievement.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {relatedAchievement.description}
                    </p>
                    <div className="flex items-center text-xs text-gray-500 gap-3 mt-3">
                      <span className="flex items-center">
                        <Users className="w-3 h-3 mr-1" />
                        {relatedAchievement.author}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {relatedAchievement.date}
                      </span>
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
