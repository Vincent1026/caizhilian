import React, { useState } from 'react'
import { MessageCircle, ThumbsUp, Reply, MoreHorizontal, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/contexts/AuthContext'

interface Comment {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  content: string
  createdAt: string
  likes: number
  isLiked: boolean
  replies?: Comment[]
}

interface CommentSectionProps {
  contentId: string
  contentType: 'news' | 'event' | 'achievement' | 'report' | 'company' | 'expert'
  comments: Comment[]
  onAddComment: (content: string, parentId?: string) => void
  onLikeComment: (commentId: string) => void
}

export default function CommentSection({ 
  contentId, 
  contentType, 
  comments: initialComments,
  onAddComment,
  onLikeComment 
}: CommentSectionProps) {
  const { user, isAuthenticated } = useAuth()
  const [comments, setComments] = useState(initialComments)
  const [newComment, setNewComment] = useState('')
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyContent, setReplyContent] = useState('')

  const handleSubmitComment = () => {
    if (!newComment.trim()) return
    
    const comment: Comment = {
      id: Date.now().toString(),
      userId: user?.id || 'guest',
      userName: user?.name || '匿名用户',
      content: newComment,
      createdAt: new Date().toISOString().split('T')[0],
      likes: 0,
      isLiked: false,
      replies: []
    }
    
    setComments([comment, ...comments])
    setNewComment('')
    onAddComment(newComment)
  }

  const handleSubmitReply = (parentId: string) => {
    if (!replyContent.trim()) return
    
    const reply: Comment = {
      id: Date.now().toString(),
      userId: user?.id || 'guest',
      userName: user?.name || '匿名用户',
      content: replyContent,
      createdAt: new Date().toISOString().split('T')[0],
      likes: 0,
      isLiked: false
    }
    
    setComments(comments.map(c => {
      if (c.id === parentId) {
        return { ...c, replies: [...(c.replies || []), reply] }
      }
      return c
    }))
    
    setReplyContent('')
    setReplyingTo(null)
  }

  const handleLike = (commentId: string) => {
    setComments(comments.map(c => {
      if (c.id === commentId) {
        return {
          ...c,
          isLiked: !c.isLiked,
          likes: c.isLiked ? c.likes - 1 : c.likes + 1
        }
      }
      return c
    }))
    onLikeComment(commentId)
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    
    if (days === 0) return '今天'
    if (days === 1) return '昨天'
    if (days < 7) return `${days}天前`
    return dateStr
  }

  return (
    <div className="space-y-6">
      {/* 评论标题 */}
      <div className="flex items-center gap-2">
        <MessageCircle className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold">评论</h3>
        <Badge variant="secondary">{comments.length}</Badge>
      </div>

      {/* 发表评论框 */}
      {isAuthenticated ? (
        <Card>
          <CardContent className="p-4">
            <div className="flex gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-medium">
                {user?.name?.charAt(0) || '用'}
              </div>
              <div className="flex-1">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="发表你的看法..."
                  className="w-full min-h-[80px] p-3 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
                <div className="flex justify-end mt-2">
                  <Button 
                    onClick={handleSubmitComment}
                    disabled={!newComment.trim()}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    发表评论
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="bg-gray-50">
          <CardContent className="p-4 text-center">
            <p className="text-gray-600">
              登录后参与评论，<a href="/login" className="text-blue-600 hover:underline">立即登录</a>
            </p>
          </CardContent>
        </Card>
      )}

      {/* 评论列表 */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <Card key={comment.id}>
            <CardContent className="p-4">
              <div className="flex gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-medium">
                  {comment.userName.charAt(0)}
                </div>
                <div className="flex-1">
                  {/* 评论头部 */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{comment.userName}</span>
                      <span className="text-xs text-gray-400">{formatDate(comment.createdAt)}</span>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="w-4 h-4 text-gray-400" />
                    </Button>
                  </div>
                  
                  {/* 评论内容 */}
                  <p className="text-gray-700 mb-3">{comment.content}</p>
                  
                  {/* 评论操作 */}
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleLike(comment.id)}
                      className={`flex items-center gap-1 text-sm ${
                        comment.isLiked ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'
                      }`}
                    >
                      <ThumbsUp className={`w-4 h-4 ${comment.isLiked ? 'fill-current' : ''}`} />
                      <span>{comment.likes || '赞'}</span>
                    </button>
                    {isAuthenticated && (
                      <button
                        onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                        className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600"
                      >
                        <Reply className="w-4 h-4" />
                        <span>回复</span>
                      </button>
                    )}
                  </div>

                  {/* 回复框 */}
                  {replyingTo === comment.id && (
                    <div className="mt-3 pl-4 border-l-2 border-gray-200">
                      <textarea
                        value={replyContent}
                        onChange={(e) => setReplyContent(e.target.value)}
                        placeholder={`回复 ${comment.userName}...`}
                        className="w-full min-h-[60px] p-2 border border-gray-200 rounded-lg resize-none text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        autoFocus
                      />
                      <div className="flex justify-end gap-2 mt-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => {
                            setReplyingTo(null)
                            setReplyContent('')
                          }}
                        >
                          取消
                        </Button>
                        <Button 
                          size="sm"
                          onClick={() => handleSubmitReply(comment.id)}
                          disabled={!replyContent.trim()}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          发送回复
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* 回复列表 */}
                  {comment.replies && comment.replies.length > 0 && (
                    <div className="mt-4 space-y-3 pl-4 border-l-2 border-blue-100">
                      {comment.replies.map((reply) => (
                        <div key={reply.id} className="flex gap-3">
                          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 font-medium text-sm">
                            {reply.userName.charAt(0)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">{reply.userName}</span>
                              <span className="text-xs text-gray-400">{formatDate(reply.createdAt)}</span>
                            </div>
                            <p className="text-gray-700 text-sm">{reply.content}</p>
                            <div className="flex items-center gap-4 mt-2">
                              <button
                                onClick={() => handleLike(reply.id)}
                                className={`flex items-center gap-1 text-xs ${
                                  reply.isLiked ? 'text-blue-600' : 'text-gray-500'
                                }`}
                              >
                                <ThumbsUp className={`w-3 h-3 ${reply.isLiked ? 'fill-current' : ''}`} />
                                <span>{reply.likes}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {comments.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <MessageCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>暂无评论，快来发表第一条评论吧</p>
          </div>
        )}
      </div>
    </div>
  )
}
