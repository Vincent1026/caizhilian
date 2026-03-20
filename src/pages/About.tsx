import React from 'react'
import { Target, Users, Award, Lightbulb, CheckCircle, Globe } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            关于材智链
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            一站式新材料推广服务平台，致力于推动新材料产业创新发展
          </p>
        </div>

        {/* Mission */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: <Target className="w-10 h-10 text-blue-600" />,
              title: '我们的使命',
              description: '通过数字化平台，打通产业链上下游，促进新材料产业的高质量发展，助力企业实现技术突破和市场拓展。'
            },
            {
              icon: <Lightbulb className="w-10 h-10 text-blue-600" />,
              title: '我们的愿景',
              description: '成为中国新材料产业最专业的服务平台，成为全球领先的新材料产业生态构建者。'
            },
            {
              icon: <Users className="w-10 h-10 text-blue-600" />,
              title: '我们的价值观',
              description: '专业、创新、合作、共赢。我们坚持以专业服务赢得信任，以创新思维引领发展，以合作精神共创价值。'
            }
          ].map((item, index) => (
            <Card key={index} className="border-gray-200">
              <CardHeader>
                <div className="mb-4">{item.icon}</div>
                <CardTitle className="text-2xl mb-3">{item.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {item.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* What We Do */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              我们做什么
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              为新材料产业提供全方位的服务支持，构建完整的产业生态体系
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: <Globe className="w-6 h-6 text-blue-600" />,
                title: '行业资讯服务',
                description: '提供及时、权威的新材料行业资讯、政策解读和市场分析，帮助企业把握行业动态。'
              },
              {
                icon: <Award className="w-6 h-6 text-blue-600" />,
                title: '智库服务',
                description: '汇聚行业报告、企业库、成果库、专家库，为企业和研究者提供决策支持和知识服务。'
              },
              {
                icon: <CheckCircle className="w-6 h-6 text-blue-600" />,
                title: '需求对接',
                description: '精准匹配供需双方，促进新材料产业链上下游高效协作，降低交易成本。'
              },
              {
                icon: <Users className="w-6 h-6 text-blue-600" />,
                title: '会议活动',
                description: '举办行业会议、技术论坛、专业培训等活动，搭建交流合作平台，促进行业交流。'
              }
            ].map((item, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 bg-white rounded-lg border border-gray-200">
                <div className="flex-shrink-0 mt-1">{item.icon}</div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {[
            { label: '服务企业', value: '2000+' },
            { label: '行业专家', value: '500+' },
            { label: '行业报告', value: '300+' },
            { label: '成果转化', value: '1000+' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
            为什么选择材智链
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              '专业团队：拥有新材料领域的资深专家和经验丰富的运营团队',
              '权威数据：与科研院所、行业协会保持紧密合作，确保数据的权威性',
              '精准匹配：基于大数据和AI技术，实现供需双方的精准匹配',
              '高效服务：专业的服务团队，快速响应客户需求',
              '安全保障：完善的信息安全体系，保护用户数据隐私',
              '持续创新：不断优化服务，提升用户体验和平台价值'
            ].map((reason, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700">{reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            加入我们，共创未来
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            无论您是企业、研究者还是个人，材智链都期待与您携手合作，共同推动新材料产业发展
          </p>
        </div>
      </div>
    </div>
  )
}
