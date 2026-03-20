import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, MapPin, Phone, Mail, Globe, Users, Building2, Star, CheckCircle, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { mockCompanies } from '@/data/mockData'

export default function CompanyDetail() {
  const { id } = useParams<{ id: string }>()
  const company = mockCompanies.find(c => c.id === id)

  if (!company) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">企业不存在</h1>
          <Link to="/think-tank/companies">
            <Button>返回企业库</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-24">
        {/* 返回按钮 */}
        <Link to="/think-tank/companies">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回企业库
          </Button>
        </Link>

        {/* 企业头部 */}
        <Card className="mb-8 border-none shadow-lg">
          <CardContent className="p-8">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center text-white font-bold text-4xl flex-shrink-0">
                {company.name[0]}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h1 className="text-3xl font-bold text-gray-900">{company.name}</h1>
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    已认证
                  </Badge>
                </div>
                <p className="text-gray-600 mb-4">{company.description}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1 text-blue-600" />
                    {company.location}
                  </span>
                  <span className="flex items-center">
                    <Users className="w-4 h-4 mr-1 text-blue-600" />
                    {company.scale}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1 text-blue-600" />
                    成立时间: 2010年
                  </span>
                </div>
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="flex gap-2 mt-6 pt-6 border-t">
              <Button className="bg-blue-600 hover:bg-blue-700">
                联系企业
              </Button>
              <Button variant="outline">
                <Star className="w-4 h-4 mr-2" />
                收藏企业
              </Button>
              <Button variant="outline">
                查看官网
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 企业信息 */}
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
                  <div className="text-gray-500 mb-1">企业性质</div>
                  <div className="text-gray-900 font-medium">高新技术企业</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">注册资本</div>
                  <div className="text-gray-900 font-medium">5000万元人民币</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">主营业务</div>
                  <div className="text-gray-900 font-medium">{company.field}</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">联系电话</div>
                  <div className="text-gray-900 font-medium flex items-center">
                    <Phone className="w-4 h-4 mr-1 text-blue-600" />
                    010-12345678
                  </div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1">电子邮箱</div>
                  <div className="text-gray-900 font-medium flex items-center">
                    <Mail className="w-4 h-4 mr-1 text-blue-600" />
                    contact@company.com
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 核心优势 */}
          <Card className="border-none shadow-md">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">核心优势</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>行业领先的技术研发能力，拥有20余项发明专利</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>完善的质量管理体系，通过ISO9001认证</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>与国内外多家知名企业建立长期合作关系</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>专业的技术服务团队，提供全流程支持</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* 产品与服务 */}
          <Card className="border-none shadow-md">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">产品与服务</h3>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="font-medium text-gray-900 mb-1">高性能复合材料</div>
                  <div className="text-xs text-gray-600">用于航空航天、汽车等领域</div>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="font-medium text-gray-900 mb-1">纳米材料</div>
                  <div className="text-xs text-gray-600">用于电子、医疗等高科技领域</div>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="font-medium text-gray-900 mb-1">材料检测服务</div>
                  <div className="text-xs text-gray-600">第三方权威检测认证</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 企业详情 */}
        <Card className="border-none shadow-md mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">企业详情</h2>
            <div className="space-y-6 text-gray-700 leading-8">
              <p>
                {company.name}是一家专注于新材料领域的高新技术企业，成立于2010年，总部位于{company.location}。公司致力于{company.field}的研发、生产和销售，拥有一支经验丰富的技术研发团队和完善的生产设施。
              </p>

              <p>
                公司坚持"技术创新、质量第一、客户至上"的经营理念，不断加大研发投入，先后承担了多项国家级和省部级科研项目。公司产品广泛应用于航空航天、汽车制造、电子信息、新能源等领域，与多家国内外知名企业建立了长期稳定的合作关系。
              </p>

              <p>
                未来，公司将继续深耕新材料领域，不断提升产品性能和服务质量，为推动新材料产业发展贡献力量。
              </p>
            </div>
          </CardContent>
        </Card>

        {/* 资质证书 */}
        <Card className="border-none shadow-md mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">资质证书</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                '高新技术企业证书',
                'ISO9001质量管理体系',
                '发明专利20余项',
                '行业领先企业'
              ].map((cert, index) => (
                <div key={index} className="text-center p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <div className="text-4xl mb-2">🏆</div>
                  <div className="text-sm text-gray-700 font-medium">{cert}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 相关企业 */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">相关企业</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {mockCompanies.filter(c => c.id !== id).slice(0, 3).map(relatedCompany => (
              <Link key={relatedCompany.id} to={`/think-tank/companies/${relatedCompany.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center text-white font-bold">
                        {relatedCompany.name[0]}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{relatedCompany.name}</div>
                        <div className="text-xs text-gray-500">{relatedCompany.field}</div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {relatedCompany.description}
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
