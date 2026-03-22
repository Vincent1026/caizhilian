import React, { useState } from 'react'
import { Bell, X, Check, CheckCheck, Settings, MessageCircle, Heart, Calendar, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/contexts/AuthContext'
import { Notification } from '@/types'

interface NotificationCenterProps {
  onClose?: () => void
}

export default function NotificationCenter({ onClose }: NotificationCenterProps) {
  const { notifications, unreadCount, markNotificationRead, markAllNotificationsRead } = useAuth()
  const [filter, setFilter] = useState<'all' | 'unread'>('all')

  const filteredNotifications = filter === 'unread' 
    ? notifications.filter(n => !n.isRead)
    : notifications

  const getTypeIcon = (type: Notification['type']) => {
    switch (type) {
      case 'system': return <AlertCircle className="w-4 h-4 text-blue-500" />
      case 'activity': return <Calendar className="w-4 h-4 text-green-500" />
      case 'comment': return <MessageCircle className="w-4 h-4 text-purple-500" />
      case 'like': return <Heart className="w-4 h-4 text-red-500" />
      case 'follow': return <Bell className="w-4 h-4 text-yellow-500" />
      default: return <Bell className="w-4 h-4 text-gray-500" />
    }
  }

  const getTypeLabel = (type: Notification['type']) => {
    switch (type) {
      case 'system': return '系统通知'
      case 'activity': return '活动提醒'
      case 'comment': return '评论回复'
      case 'like': return '点赞通知'
      case 'follow': return '关注通知'
      default: return '通知'
    }
  }

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return '刚刚'
    if (minutes < 60) return `${minutes}分钟前`
    if (hours < 24) return `${hours}小时前`
    if (days < 7) return `${days}天前`
    return date.toLocaleDateString()
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center gap-2">
          <CardTitle className="text-lg">消息通知</CardTitle>
          {unreadCount > 0 && (
            <Badge className="bg-red-500">{unreadCount}条未读</Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={markAllNotificationsRead}>
              <CheckCheck className="w-4 h-4 mr-1" />全部已读
            </Button>
          )}
          {onClose && (
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {/* 筛选 */}
        <div className="flex border-b px-4 py-2 gap-4">
          <button
            onClick={() => setFilter('all')}
            className={`text-sm pb-2 border-b-2 transition ${
              filter === 'all' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500'
            }`}
          >
            全部 ({notifications.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`text-sm pb-2 border-b-2 transition ${
              filter === 'unread' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500'
            }`}
          >
            未读 ({unreadCount})
          </button>
        </div>

        {/* 通知列表 */}
        <div className="max-h-96 overflow-y-auto">
          {filteredNotifications.length === 0 ? (
            <div className="py-12 text-center text-gray-500">
              <Bell className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>暂无通知</p>
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 border-b hover:bg-gray-50 cursor-pointer transition ${
                  !notification.isRead ? 'bg-blue-50' : ''
                }`}
                onClick={() => !notification.isRead && markNotificationRead(notification.id)}
              >
                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    {getTypeIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-gray-500">{getTypeLabel(notification.type)}</span>
                      {!notification.isRead && (
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      )}
                    </div>
                    <p className="font-medium text-gray-900 truncate">{notification.title}</p>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">{notification.content}</p>
                    <p className="text-xs text-gray-400 mt-2">{formatTime(notification.createdAt)}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}