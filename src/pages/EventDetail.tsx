import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, MapPin, Clock, Users, Ticket, Share2, Bookmark, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { mockEvents } from '@/data/mockData'

export default function EventDetail() {
  const { id } = useParams<{ id: string }>()
  const event = mockEvents.find(e => e.id === id)

  const [showRegistrationForm, setShowRegistrationForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    position: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = '请输入姓名'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = '请输入手机号'
    } else if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = '请输入有效的手机号'
    }

    if (!formData.email.trim()) {
      newErrors.email = '请输入邮箱'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '请输入有效的邮箱地址'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmitRegistration = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // 模拟API请求
      await new Promise((resolve) => setTimeout(resolve, 2000))

      console.log('Registration submitted:', formData)
      setSubmitStatus('success')

      // 重置表单
      setFormData({
        name: '',
        phone: '',
        email: '',
        company: '',
        position: '',
      })

      // 3秒后关闭表单
      setTimeout(() => {
        setShowRegistrationForm(false)
        setSubmitStatus('idle')
      }, 3000)
    } catch (error) {
      setSubmitStatus('error')
      console.error('Registration error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">活动不存在</h1>
          <Link to="/events">
            <Button>返回活动列表</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-24">
        {/* 返回按钮 */}
        <Link to="/events">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回活动列表
          </Button>
        </Link>

        {/* 活动头部 */}
        <Card className="mb-8 border-none shadow-lg">
          <CardContent className="p-8">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                {event.type}
              </Badge>
              <Badge className={event.isFree ? "bg-green-100 text-green-700 hover:bg-green-100" : "bg-orange-100 text-orange-700 hover:bg-orange-100"}>
                {event.isFree ? '免费活动' : `¥${event.price}`}
              </Badge>
              <Badge variant="outline" className="border-blue-200 text-blue-700">
                {event.location}
              </Badge>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {event.title}
            </h1>

            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              {event.description}
            </p>

            {/* 活动信息 */}
            <div className="grid md:grid-cols-2 gap-4 mb-6 pb-6 border-b">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <div className="font-medium text-gray-900">活动时间</div>
                  <div className="text-sm text-gray-600">{event.date}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <div className="font-medium text-gray-900">活动地点</div>
                  <div className="text-sm text-gray-600">{event.location}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <div className="font-medium text-gray-900">活动时长</div>
                  <div className="text-sm text-gray-600">3小时</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <div className="font-medium text-gray-900">参与人数</div>
                  <div className="text-sm text-gray-600">{event.participants} / {event.capacity}人</div>
                </div>
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="flex gap-2">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 flex-1"
                onClick={() => setShowRegistrationForm(!showRegistrationForm)}
              >
                <Ticket className="w-4 h-4 mr-2" />
                {showRegistrationForm ? '取消报名' : '立即报名'}
              </Button>
              <Button variant="outline" size="lg">
                <Bookmark className="w-4 h-4 mr-2" />
                收藏
              </Button>
              <Button variant="outline" size="lg">
                <Share2 className="w-4 h-4 mr-2" />
                分享
              </Button>
            </div>

            {/* 报名表单 */}
            {showRegistrationForm && (
              <div className="mt-6 p-6 bg-gray-50 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">活动报名</h3>
                <form onSubmit={handleSubmitRegistration} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="reg-name">姓名 <span className="text-red-500">*</span></Label>
                      <Input
                        id="reg-name"
                        type="text"
                        placeholder="请输入您的姓名"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={errors.name ? 'border-red-300 focus:border-red-500' : ''}
                      />
                      {errors.name && (
                        <p className="text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="reg-phone">手机号 <span className="text-red-500">*</span></Label>
                      <Input
                        id="reg-phone"
                        type="tel"
                        placeholder="请输入您的手机号"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={errors.phone ? 'border-red-300 focus:border-red-500' : ''}
                      />
                      {errors.phone && (
                        <p className="text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="reg-email">邮箱 <span className="text-red-500">*</span></Label>
                      <Input
                        id="reg-email"
                        type="email"
                        placeholder="请输入您的邮箱"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={errors.email ? 'border-red-300 focus:border-red-500' : ''}
                      />
                      {errors.email && (
                        <p className="text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="reg-company">公司名称</Label>
                      <Input
                        id="reg-company"
                        type="text"
                        placeholder="请输入公司名称"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reg-position">职位</Label>
                    <Input
                      id="reg-position"
                      type="text"
                      placeholder="请输入您的职位"
                      value={formData.position}
                      onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    />
                  </div>

                  {submitStatus === 'success' && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-green-700 font-medium">报名成功！我们会尽快与您确认。</span>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2">
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                      <span className="text-red-700 font-medium">报名失败，请稍后再试。</span>
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        提交中...
                      </>
                    ) : (
                      '确认报名'
                    )}
                  </Button>
                </form>
              </div>
            )}
          </CardContent>
        </Card>

        {/* 活动详情 */}
        <Card className="border-none shadow-md mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">活动详情</h2>
            <div className="space-y-6 text-gray-700 leading-8">
              <p>
                本次活动将汇聚新材料行业的专家学者、企业高管、投资人等，共同探讨行业发展趋势，分享最新技术成果，促进产业链上下游的深度合作。
              </p>

              <h3 className="text-xl font-bold text-gray-900">活动亮点</h3>
              <ul className="list-disc list-inside space-y-2">
                <li>权威专家主题演讲，深度解析行业发展方向</li>
                <li>企业案例分享，学习成功经验</li>
                <li>圆桌论坛讨论，碰撞思想火花</li>
                <li>现场项目对接，促成合作机会</li>
                <li>优质产品展示，感受前沿科技魅力</li>
              </ul>

              <h3 className="text-xl font-bold text-gray-900">议程安排</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="text-sm text-blue-600 font-medium w-24">09:00-09:30</div>
                  <div>签到入场</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-sm text-blue-600 font-medium w-24">09:30-10:30</div>
                  <div>主题演讲：新材料产业发展趋势</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-sm text-blue-600 font-medium w-24">10:30-11:30</div>
                  <div>企业案例分享</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-sm text-blue-600 font-medium w-24">11:30-12:30</div>
                  <div>圆桌论坛：产业发展与技术创新</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-sm text-blue-600 font-medium w-24">12:30-13:30</div>
                  <div>午餐与自由交流</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-sm text-blue-600 font-medium w-24">13:30-15:00</div>
                  <div>项目对接与现场交流</div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900">注意事项</h3>
              <ul className="list-disc list-inside space-y-2">
                <li>请提前30分钟到达会场签到</li>
                <li>活动当天请携带有效身份证件</li>
                <li>会场提供免费停车位</li>
                <li>如需取消报名，请至少提前2天通知主办方</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* 演讲嘉宾 */}
        <Card className="border-none shadow-md mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">演讲嘉宾</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { name: '张教授', title: '清华大学材料学院教授', company: '清华大学' },
                { name: '李总', title: '新材料行业资深专家', company: '某上市公司' },
                { name: '王博士', title: '科研机构研究员', company: '中科院' }
              ].map((speaker, index) => (
                <div key={index} className="text-center p-4 border border-gray-200 rounded-lg">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-xl">
                    {speaker.name[0]}
                  </div>
                  <div className="font-semibold text-gray-900">{speaker.name}</div>
                  <div className="text-sm text-gray-600">{speaker.title}</div>
                  <div className="text-xs text-gray-500 mt-1">{speaker.company}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 相关活动 */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">相关活动</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {mockEvents.filter(e => e.id !== id).slice(0, 2).map(relatedEvent => (
              <Link key={relatedEvent.id} to={`/events/${relatedEvent.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 text-xs">
                        {relatedEvent.type}
                      </Badge>
                      <Badge className={relatedEvent.isFree ? "bg-green-100 text-green-700 hover:bg-green-100" : "bg-orange-100 text-orange-700 hover:bg-orange-100"} text-xs>
                        {relatedEvent.isFree ? '免费' : `¥${relatedEvent.price}`}
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      {relatedEvent.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                      {relatedEvent.description}
                    </p>
                    <div className="flex items-center text-xs text-gray-500 gap-3">
                      <span className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {relatedEvent.date}
                      </span>
                      <span className="flex items-center">
                        <Users className="w-3 h-3 mr-1" />
                        {relatedEvent.participants}人已报名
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
