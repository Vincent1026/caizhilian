import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Mail, Phone, Building2, GraduationCap, Award, BookOpen, Calendar, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { mockExperts } from '@/data/mockData'

export default function ExpertDetail() {
  const { id } = useParams<{ id: string }>()
  const expert = mockExperts.find(e => e.id === id)

  if (!expert) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">专家不存在</h1>
          <Link to="/think-tank/experts">
            <Button>返回专家库</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-24">
        {/* 返回按钮 */}
        <Link to="/think-tank/experts">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回专家库
          </Button>
        </Link>

        {/* 专家头部 */}
        <Card className="mb-8 border-none shadow-lg">
          <CardContent className="p-8">
            <div className="flex items-start gap-6">
              <div className="w-28 h-28 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center text-white font-bold text-5xl flex-shrink-0">
                {expert.name[0]}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h1 className="text-3xl font-bold text-gray-900">{expert.name}</h1>
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                    <Star className="w-3 h-3 mr-1" />
                    知名专家
                  </Badge>
                </div>
                <p className="text-gray-600 mb-3">{expert.title}</p>
                <p className="text-gray-700 mb-4">{expert.description}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center">
                    <Building2 className="w-4 h-4 mr-1 text-blue-600" />
                    {expert.organization}
                  </span>
                  <span className="flex items-center">
                    <GraduationCap className="w-4 h-4 mr-1 text-blue-600" />
                    {expert.education}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1 text-blue-600" />
                    从业 {expert.experience}
                  </span>
                </div>
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="flex gap-2 mt-6 pt-6 border-t">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Mail className="w-4 h-4 mr-2" />
                在线咨询
              </Button>
              <Button variant="outline">
                <Phone className="w-4 h-4 mr-2" />
                电话预约
              </Button>
              <Button variant="outline">
                <Star className="w-4 h-4 mr-2" />
                收藏专家
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 专家信息 */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* 基本信息 */}
          <Card className="border-none shadow-md">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Building2 className="w-5 h-5 mr-2 text-blue-600" />
                基本信息
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-gray-500 mb-1">工作单位</div>
                  <div className="text-gray-900 font-medium">{expert.organization}</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">职称职务</div>
                  <div className="text-gray-900 font-medium">{expert.title}</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">教育背景</div>
                  <div className="text-gray-900 font-medium">{expert.education}</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">从业年限</div>
                  <div className="text-gray-900 font-medium">{expert.experience}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 研究领域 */}
          <Card className="border-none shadow-md">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">研究领域</h3>
              <div className="flex flex-wrap gap-2">
                {(expert.specialties || expert.fields || []).map(specialty => (
                  <Badge key={specialty} variant="outline" className="border-blue-200 text-blue-700">
                    {specialty}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 成就荣誉 */}
          <Card className="border-none shadow-md">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2 text-blue-600" />
                成就荣誉
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• 国家科技进步奖获得者</li>
                <li>• 发表学术论文100余篇</li>
                <li>• 授权发明专利50余项</li>
                <li>• 主持国家级项目8项</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* 专家详情 */}
        <Card className="border-none shadow-md mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">专家介绍</h2>
            <div className="space-y-6 text-gray-700 leading-8">
              <p>
                {expert.name}是{expert.organization}的{expert.title}，在{expert.organization}工作多年，拥有丰富的理论知识和实践经验。主要研究方向为{expert.specialties.join('、')}等领域。
              </p>

              <p>
                专家长期致力于新材料技术的研发和产业化工作，先后主持或参与了多项国家级和省部级科研项目，在国内外重要期刊上发表学术论文100余篇，授权发明专利50余项。其研究成果在航空航天、汽车制造、电子信息等领域得到了广泛应用，产生了显著的经济效益和社会效益。
              </p>

              <p>
                专家还积极参与行业交流和技术推广工作，担任多个学术期刊的编委、多个专业学会的理事，为推动新材料产业发展做出了重要贡献。
              </p>
            </div>
          </CardContent>
        </Card>

        {/* 主要项目 */}
        <Card className="border-none shadow-md mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">主要项目</h2>
            <div className="space-y-4">
              {[
                {
                  name: '高性能复合材料关键技术研究',
                  role: '项目负责人',
                  duration: '2020-2024',
                  status: '已结题'
                },
                {
                  name: '纳米材料在电子器件中的应用研究',
                  role: '技术负责人',
                  duration: '2021-2023',
                  status: '已结题'
                },
                {
                  name: '绿色建材产业化示范项目',
                  role: '首席专家',
                  duration: '2022-2025',
                  status: '进行中'
                }
              ].map((project, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{project.name}</h4>
                    <Badge className={project.status === '进行中' ? "bg-green-100 text-green-700 hover:bg-green-100" : "bg-gray-100 text-gray-700 hover:bg-gray-100"}>
                      {project.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>担任角色: {project.role}</div>
                    <div>项目周期: {project.duration}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 主要论文 */}
        <Card className="border-none shadow-md mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <BookOpen className="w-5 h-5 mr-2 text-blue-600" />
              主要论文
            </h2>
            <div className="space-y-4">
              {[
                'Graphene-based Composite Materials for Aerospace Applications, Advanced Materials, 2023',
                'Nanostructured Materials for Energy Storage Applications, Nature Materials, 2022',
                'Sustainable Composite Materials for Green Building, Journal of Materials Science, 2021'
              ].map((paper, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-700">{paper}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 相关专家 */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">相关专家</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {mockExperts.filter(e => e.id !== id).slice(0, 3).map(relatedExpert => (
              <Link key={relatedExpert.id} to={`/think-tank/experts/${relatedExpert.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white font-bold">
                        {relatedExpert.name[0]}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{relatedExpert.name}</div>
                        <div className="text-xs text-gray-500">{relatedExpert.title}</div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {relatedExpert.description}
                    </p>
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
