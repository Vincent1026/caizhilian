import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  User, Settings, Heart, MessageCircle, Bell, LogOut, 
  ChevronRight, Camera, Mail, Phone, Building, Briefcase,
  Edit2, Trash2, Clock, Star, TrendingUp, Database, Users,
  Calendar, Target, CheckCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/contexts/AuthContext'

// 模拟收藏数据
const mockFavorites = [
  { id: '1', contentId: '1', contentType: 'news', title: '激光工艺制备硅-石墨烯电池负极', createdAt: '2026-03-15', coverImage: '' },
  { id: '2', contentId: '5', contentType: 'report', title: '2026年中国石墨烯产业发展蓝皮书', createdAt: '2026-03-14', coverImage: '' },
  { id: '3', contentId: '3', contentType: 'company', title: '宁德时代新能源科技股份有限公司', createdAt: '2026-03-10', coverImage: '' },
  { id: '4', contentId: '2', contentType: 'expert', title: '张荣院士 - 厦门大学', createdAt: '2026-03-08', coverImage: '' },
]

// 模拟评论数据
const mockComments = [
  { id: '1', contentId: '1', contentType: 'news', content: '这项技术非常突破，期待早日实现商业化！', createdAt: '2026-03-15 14:30', likes: 12 },
  { id: '2', contentId: '5', contentType: 'report', content: '报告内容详实，对了解行业趋势很有帮助', createdAt: '2026-03-14 10:20', likes: 8 },
  { id: '3', contentId: '3', contentType: 'event', content: '已经报名，期待与各位专家交流', createdAt: '2026-03-10 09:15', likes: 5 },
]

// 模拟通知数据
const mockNotifications = [
  { id: '1', type: 'comment_reply', title: '有人回复了您的评论', content: '张教授回复了您在"激光工艺制备硅-石墨烯电池负极"的评论', isRead: false, createdAt: '2026-03-18 16:00' },
  { id: '2', type: 'favorite', title: '您收藏的内容有更新', content: '您收藏的"2026年中国石墨烯产业发展蓝皮书"已更新', isRead: false, createdAt: '2026-03-17 11:30' },
  { id: '3', type: 'event_reminder', title: '活动提醒', content: '"2026石墨烯创新大会"将于3天后开始', isRead: true, createdAt: '2026-03-15 09:00' },
]

type TabType = 'profile' | 'favorites' | 'comments' | 'notifications' | 'settings'

export default function Profile() {
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()
  const [activeTab, setActiveTab] = useState<TabType>('profile')
  const [isEditing, setIsEditing] = useState(false)
  const [notifications] = useState(mockNotifications)
  const [favorites] = useState(mockFavorites)
  const [comments] = useState(mockComments)

  // 用户资料模拟数据
  const [profile, setProfile] = useState({
    name: user?.name || '用户名',
    email: user?.email || 'user@example.com',
    phone: '138****8888',
    company: '示例科技有限公司',
    position: '技术总监',
    bio: '专注于新材料领域的研究与开发，关注石墨烯、碳纳米管等前沿材料的技术进展。',
    memberType: 'vip' as 'free' | 'vip' | 'enterprise',
    createdAt: '2025-06-15',
    favoritesCount: 24,
    commentsCount: 15,
  })

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
    }
  }, [isAuthenticated, navigate])

  if (!isAuthenticated) {
    return null
  }

  const unreadCount = notifications.filter(n => !n.isRead).length

  const getContentTypeIcon = (type: string) => {
    switch (type) {
      case 'news': return <TrendingUp className="w-4 h-4" />
      case 'report': return <Database className="w-4 h-4" />
      case 'company': return <Building className="w-4 h-4" />
      case 'expert': return <Users className="w-4 h-4" />
      case 'event': return <Calendar className="w-4 h-4" />
      default: return <Target className="w-4 h-4" />
    }
  }

  const getContentTypeLabel = (type: string) => {
    switch (type) {
      case 'news': return '资讯'
      case 'report': return '报告'
      case 'company': return '企业'
      case 'expert': return '专家'
      case 'event': return '活动'
      default: return '内容'
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            {/* 会员卡片 */}
            <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <User className="w-5 h-5" />
                      <span className="text-blue-100">个人资料</span>
                    </div>
                    <h2 className="text-2xl font-bold mb-1">{profile.name}</h2>
                    <p className="text-blue-100">{profile.email}</p>
                  </div>
                  <div className="text-center">
                    <div className="inline-flex items-center gap-1 bg-white/20 px-4 py-2 rounded-full">
                      {profile.memberType === 'vip' && <Star className="w-5 h-5 text-yellow-300 fill-current" />}
                      <span className="font-medium">
                        {profile.memberType === 'free' ? '免费用户' : profile.memberType === 'vip' ? 'VIP会员' : '企业用户'}
                      </span>
                    </div>
                    {profile.memberType !== 'free' && (
                      <p className="text-xs text-blue-200 mt-2">有效期至 2027-06-15</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 统计信息 */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-blue-600">{profile.favoritesCount}</div>
                  <div className="text-sm text-gray-600">收藏数量</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-blue-600">{profile.commentsCount}</div>
                  <div className="text-sm text-gray-600">评论数量</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-blue-600">12</div>
                  <div className="text-sm text-gray-600">互动积分</div>
                </CardContent>
              </Card>
            </div>

            {/* 详细信息 */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg">详细信息</CardTitle>
                <Button variant="outline" size="sm" onClick={() => setIsEditing(!isEditing)}>
                  <Edit2 className="w-4 h-4 mr-1" />
                  {isEditing ? '保存' : '编辑'}
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                      <Mail className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">邮箱</p>
                      <p className="font-medium">{profile.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                      <Phone className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">手机</p>
                      <p className="font-medium">{profile.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                      <Building className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">公司</p>
                      <p className="font-medium">{profile.company}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">职位</p>
                      <p className="font-medium">{profile.position}</p>
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-xs text-gray-500 mb-1">个人简介</p>
                  <p className="text-gray-700">{profile.bio}</p>
                </div>
                <div className="pt-4 border-t text-sm text-gray-500">
                  <Clock className="w-4 h-4 inline mr-1" />
                  加入时间：{profile.createdAt}
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 'favorites':
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold mb-4">我的收藏</h2>
            {favorites.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                        {getContentTypeIcon(item.contentType)}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{item.title}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Badge variant="outline" className="text-xs">
                            {getContentTypeLabel(item.contentType)}
                          </Badge>
                          <span>·</span>
                          <span>{item.createdAt}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="w-4 h-4 text-gray-400" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )

      case 'comments':
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold mb-4">我的评论</h2>
            {comments.map((comment) => (
              <Card key={comment.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-700 mb-2">{comment.content}</p>
                      <div className="flex items-center gap-3 text-sm text-gray-500">
                        <Badge variant="outline" className="text-xs">
                          {getContentTypeLabel(comment.contentType)}
                        </Badge>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {comment.createdAt}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-3 h-3" />
                          {comment.likes}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )

      case 'notifications':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">我的消息</h2>
              {unreadCount > 0 && (
                <Badge className="bg-red-500">{unreadCount} 未读</Badge>
              )}
            </div>
            {notifications.map((notification) => (
              <Card key={notification.id} className={`hover:shadow-md transition-shadow ${!notification.isRead ? 'border-blue-300 bg-blue-50/50' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      notification.type === 'comment_reply' ? 'bg-purple-50 text-purple-600' :
                      notification.type === 'favorite' ? 'bg-red-50 text-red-600' :
                      'bg-blue-50 text-blue-600'
                    }`}>
                      {notification.type === 'comment_reply' ? <MessageCircle className="w-5 h-5" /> :
                       notification.type === 'favorite' ? <Heart className="w-5 h-5" /> :
                       <Bell className="w-5 h-5" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{notification.title}</p>
                      <p className="text-sm text-gray-600 mb-1">{notification.content}</p>
                      <p className="text-xs text-gray-400">{notification.createdAt}</p>
                    </div>
                    {!notification.isRead && (
                      <div className="w-2 h-2 bg-blue-600 rounded-full" />
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )

      case 'settings':
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold mb-4">账户设置</h2>
            
            <Card>
              <CardContent className="p-0">
                <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Settings className="w-5 h-5 text-gray-600" />
                    <span>账户安全</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-0">
                <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-gray-600" />
                    <span>通知设置</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-0">
                <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Star className="w-5 h-5 text-gray-600" />
                    <span>会员中心</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              </CardContent>
            </Card>

            <Card className="border-red-200">
              <CardContent className="p-0">
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center justify-between p-4 hover:bg-red-50 transition-colors text-red-600"
                >
                  <div className="flex items-center gap-3">
                    <LogOut className="w-5 h-5" />
                    <span>退出登录</span>
                  </div>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </CardContent>
            </Card>
          </div>
        )
    }
  }

  const tabs = [
    { id: 'profile', label: '资料', icon: User },
    { id: 'favorites', label: '收藏', icon: Heart },
    { id: 'comments', label: '评论', icon: MessageCircle },
    { id: 'notifications', label: '消息', icon: Bell, badge: unreadCount },
    { id: 'settings', label: '设置', icon: Settings },
  ] as const

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* 移动端标签导航 */}
        <div className="md:hidden mb-6">
          <div className="flex overflow-x-auto gap-2 pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
                {tab.badge && tab.badge > 0 && (
                  <span className="bg-red-500 text-white text-xs px-1.5 rounded-full">
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-6">
          {/* 桌面端侧边栏 */}
          <div className="hidden md:block w-56 shrink-0">
            <Card className="sticky top-24">
              <CardContent className="p-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all ${
                      activeTab === tab.id
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <tab.icon className="w-5 h-5" />
                      <span>{tab.label}</span>
                    </div>
                    {tab.badge && tab.badge > 0 && (
                      <Badge className="bg-red-500 text-white text-xs">
                        {tab.badge}
                      </Badge>
                    )}
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* 主内容区 */}
          <div className="flex-1">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  )
}
