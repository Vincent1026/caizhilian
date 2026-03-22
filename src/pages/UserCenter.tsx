import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  User, Settings, Heart, History, Bell, FileText, 
  Building2, Lightbulb, Users, Calendar, ChevronRight,
  Edit2, Camera, Save, Trash2
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function UserCenter() {
  const { user, favorites, history, notifications, updateProfile, isAuthenticated } = useAuth()
  const [editing, setEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    company: user?.company || '',
    bio: user?.bio || '',
  })

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle>请先登录</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-gray-600 mb-4">登录后查看个人中心</p>
            <Link to="/login">
              <Button className="bg-blue-600 hover:bg-blue-700">立即登录</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const handleSaveProfile = async () => {
    await updateProfile(profile)
    setEditing(false)
  }

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      news: '资讯',
      report: '报告',
      company: '企业',
      achievement: '成果',
      expert: '专家',
      event: '活动',
    }
    return labels[type] || type
  }

  const getTypePath = (type: string, id: string) => {
    const paths: Record<string, string> = {
      news: `/news/${id}`,
      report: `/think-tank/reports/${id}`,
      company: `/think-tank/companies/${id}`,
      achievement: `/think-tank/achievements/${id}`,
      expert: `/think-tank/experts/${id}`,
      event: `/events/${id}`,
    }
    return paths[type] || '/'
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* 用户信息卡片 */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              {/* 头像 */}
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                  {user?.avatar ? (
                    <img src={user.avatar} alt="" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    user?.name?.charAt(0) || 'U'
                  )}
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center border">
                  <Camera className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              {/* 基本信息 */}
              <div className="flex-1">
                {editing ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-gray-600">姓名</label>
                        <Input 
                          value={profile.name} 
                          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">邮箱</label>
                        <Input 
                          value={profile.email} 
                          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">电话</label>
                        <Input 
                          value={profile.phone} 
                          onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">公司</label>
                        <Input 
                          value={profile.company} 
                          onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">个人简介</label>
                      <textarea
                        value={profile.bio}
                        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                        className="w-full p-2 border rounded-lg resize-none"
                        rows={3}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={handleSaveProfile} className="bg-blue-600 hover:bg-blue-700">
                        <Save className="w-4 h-4 mr-2" />保存
                      </Button>
                      <Button variant="outline" onClick={() => setEditing(false)}>取消</Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold">{user?.name}</h2>
                      <Badge className={user?.membershipLevel === 'vip' ? 'bg-yellow-500' : 'bg-gray-500'}>
                        {user?.membershipLevel === 'vip' ? 'VIP会员' : '普通用户'}
                      </Badge>
                    </div>
                    <p className="text-gray-600 mb-1">{user?.email}</p>
                    {user?.company && <p className="text-gray-600 mb-1">{user?.company}</p>}
                    {user?.bio && <p className="text-gray-500 mt-2">{user?.bio}</p>}
                    <Button variant="outline" size="sm" className="mt-4" onClick={() => setEditing(true)}>
                      <Edit2 className="w-4 h-4 mr-2" />编辑资料
                    </Button>
                  </>
                )}
              </div>

              {/* 统计数据 */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">{favorites.length}</div>
                  <div className="text-sm text-gray-600">收藏</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">{history.length}</div>
                  <div className="text-sm text-gray-600">浏览</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">{notifications.filter(n => !n.isRead).length}</div>
                  <div className="text-sm text-gray-600">未读</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tab 内容 */}
        <Tabs defaultValue="favorites" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="favorites" className="flex items-center gap-2">
              <Heart className="w-4 h-4" />我的收藏
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <History className="w-4 h-4" />浏览历史
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="w-4 h-4" />消息通知
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />账号设置
            </TabsTrigger>
          </TabsList>

          {/* 我的收藏 */}
          <TabsContent value="favorites">
            <Card>
              <CardHeader>
                <CardTitle>我的收藏 ({favorites.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {favorites.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Heart className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>暂无收藏内容</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {favorites.map((item) => (
                      <Link
                        key={item.id}
                        to={getTypePath(item.targetType, item.targetId)}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                      >
                        <div className="flex items-center gap-3">
                          <Badge variant="outline">{getTypeLabel(item.targetType)}</Badge>
                          <span className="font-medium">{item.targetTitle}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <span className="text-sm">{new Date(item.createdAt).toLocaleDateString()}</span>
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* 浏览历史 */}
          <TabsContent value="history">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>浏览历史 ({history.length})</CardTitle>
                <Button variant="ghost" size="sm" className="text-red-600">
                  <Trash2 className="w-4 h-4 mr-2" />清空历史
                </Button>
              </CardHeader>
              <CardContent>
                {history.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <History className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>暂无浏览记录</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {history.map((item) => (
                      <Link
                        key={item.id}
                        to={getTypePath(item.targetType, item.targetId)}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                      >
                        <div className="flex items-center gap-3">
                          <Badge variant="outline">{getTypeLabel(item.targetType)}</Badge>
                          <span className="font-medium">{item.targetTitle}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <span className="text-sm">{new Date(item.visitedAt).toLocaleDateString()}</span>
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* 消息通知 */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>消息通知 ({notifications.length})</CardTitle>
                <Button variant="ghost" size="sm">全部标为已读</Button>
              </CardHeader>
              <CardContent>
                {notifications.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <Bell className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>暂无消息通知</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {notifications.map((item) => (
                      <div
                        key={item.id}
                        className={`p-4 rounded-lg border ${item.isRead ? 'bg-gray-50' : 'bg-blue-50 border-blue-200'}`}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant={item.isRead ? 'secondary' : 'default'}>{item.type}</Badge>
                              <span className="font-medium">{item.title}</span>
                            </div>
                            <p className="text-gray-600 text-sm">{item.content}</p>
                          </div>
                          <span className="text-xs text-gray-500">
                            {new Date(item.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* 账号设置 */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>账号设置</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-medium mb-2">修改密码</h4>
                  <div className="space-y-2 max-w-md">
                    <Input type="password" placeholder="当前密码" />
                    <Input type="password" placeholder="新密码" />
                    <Input type="password" placeholder="确认新密码" />
                    <Button className="bg-blue-600 hover:bg-blue-700">更新密码</Button>
                  </div>
                </div>
                <div className="border-t pt-6">
                  <h4 className="font-medium mb-2">会员升级</h4>
                  <p className="text-gray-600 mb-4">升级VIP会员，享受更多专属服务</p>
                  <Link to="/membership">
                    <Button className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600">
                      查看会员权益
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}