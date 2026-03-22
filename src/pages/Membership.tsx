import React from 'react'
import { Link } from 'react-router-dom'
import { Check, Crown, Building, Star, ArrowRight, Zap, Shield, Users, FileText, Calendar, Headphones } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const plans = [
  {
    id: 'free',
    name: '免费用户',
    price: '¥0',
    period: '永久',
    icon: Users,
    color: 'gray',
    features: [
      { text: '浏览行业资讯', included: true },
      { text: '查看企业库', included: true },
      { text: '搜索专家信息', included: true },
      { text: '报名公开活动', included: true },
      { text: '下载行业报告', included: false },
      { text: '查看完整联系方式', included: false },
      { text: '优先客服支持', included: false },
      { text: '企业品牌展示', included: false },
    ],
    cta: '当前计划',
    popular: false,
  },
  {
    id: 'vip',
    name: 'VIP会员',
    price: '¥99',
    period: '/月',
    icon: Crown,
    color: 'yellow',
    features: [
      { text: '免费用户全部权益', included: true },
      { text: '下载行业报告', included: true },
      { text: '查看完整联系方式', included: true },
      { text: '优先客服支持', included: true },
      { text: '专属活动优先报名', included: true },
      { text: '专家一对一咨询', included: false },
      { text: '企业品牌展示', included: false },
    ],
    cta: '立即开通',
    popular: true,
  },
  {
    id: 'enterprise',
    name: '企业用户',
    price: '¥999',
    period: '/月',
    icon: Building,
    color: 'blue',
    features: [
      { text: 'VIP会员全部权益', included: true },
      { text: '专家一对一咨询', included: true },
      { text: '企业品牌展示', included: true },
      { text: '发布供需信息', included: true },
      { text: '活动主办权', included: true },
      { text: '专属客户经理', included: true },
      { text: '定制化数据分析', included: true },
    ],
    cta: '联系我们',
    popular: false,
  },
]

const benefits = [
  { icon: FileText, title: '海量报告', desc: '独家行业报告抢先看' },
  { icon: Users, title: '人脉拓展', desc: '对接行业顶尖专家' },
  { icon: Calendar, title: '活动优先', desc: '热门活动优先报名' },
  { icon: Headphones, title: '专属服务', desc: '7×24小时客服支持' },
]

export default function Membership() {
  const getColorClasses = (color: string) => {
    switch (color) {
      case 'yellow':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          button: 'bg-yellow-500 hover:bg-yellow-600',
          text: 'text-yellow-600',
          icon: 'bg-yellow-100 text-yellow-600',
        }
      case 'blue':
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          button: 'bg-blue-600 hover:bg-blue-700',
          text: 'text-blue-600',
          icon: 'bg-blue-100 text-blue-600',
        }
      default:
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          button: 'bg-gray-600 hover:bg-gray-700',
          text: 'text-gray-600',
          icon: 'bg-gray-100 text-gray-600',
        }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Hero */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
            <Crown className="w-4 h-4 mr-1" />
            会员权益
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            升级会员，解锁更多权益
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            加入材智链会员体系，获取行业前沿资讯，连接产业链资源，助力企业快速发展
          </p>
        </div>

        {/* 权益展示 */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{benefit.title}</h3>
                <p className="text-sm text-gray-600">{benefit.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 定价卡片 */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {plans.map((plan) => {
            const colors = getColorClasses(plan.color)
            return (
              <Card 
                key={plan.id} 
                className={`relative overflow-hidden ${plan.popular ? 'border-2 border-blue-500 shadow-xl' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0">
                    <Badge className="bg-blue-600 rounded-tl-lg rounded-br-lg rounded-t-none">
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      最受欢迎
                    </Badge>
                  </div>
                )}
                <CardHeader className={`${colors.bg} pb-6`}>
                  <div className={`w-12 h-12 ${colors.icon} rounded-xl flex items-center justify-center mb-3`}>
                    <plan.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className="text-gray-500">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        {feature.included ? (
                          <Check className={`w-5 h-5 ${colors.text} shrink-0`} />
                        ) : (
                          <div className="w-5 h-5 rounded-full border border-gray-300 shrink-0" />
                        )}
                        <span className={feature.included ? 'text-gray-700' : 'text-gray-400'}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${colors.button} ${plan.popular ? 'py-6 text-lg' : ''}`}
                    variant={plan.popular ? 'default' : 'outline'}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* FAQ */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-center mb-8">常见问题</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">如何升级会员？</h3>
                <p className="text-gray-600 text-sm">点击上方心仪的会员计划，完成支付即可立即享受对应权益。支付支持微信、支付宝等多种方式。</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">会员可以退款吗？</h3>
                <p className="text-gray-600 text-sm">付费会员7天内无理由退款，超过7天可申请按剩余天数折算退款。具体请咨询客服。</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">企业用户有哪些专属服务？</h3>
                <p className="text-gray-600 text-sm">企业用户配备专属客户经理，提供定制化数据分析、品牌全站展示、供需信息发布等企业级服务。</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">会员到期后会发生什么？</h3>
                <p className="text-gray-600 text-sm">会员到期后，您将失去专属权益但保留历史收藏记录。续费后可立即恢复全部权益。</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white border-0">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-2">还有其他问题？</h2>
            <p className="text-blue-100 mb-6">联系我们的客服团队，获取专业解答</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  联系客服
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                查看更多权益
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
