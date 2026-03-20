import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, User, Eye, Heart, Share2, Bookmark } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { CommentSection } from '@/components/CommentSection'
import { mockNews } from '@/data/mockData'
import { Comment } from '@/types'

export default function NewsDetail() {
  const { id } = useParams<{ id: string }>()
  const news = mockNews.find(n => n.id === id)

  // 模拟评论数据
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      contentId: id || '',
      contentType: 'news',
      userId: '1',
      userName: '材料专家',
      content: '这篇报道非常有深度，对行业趋势的分析很到位。期待更多关于纳米材料的文章。',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      likes: 12,
      isLiked: false,
    },
    {
      id: '2',
      contentId: id || '',
      contentType: 'news',
      userId: '2',
      userName: '科技爱好者',
      content: '作为从业者，我深感新材料行业的发展机遇巨大。希望能有更多企业间合作的机会。',
      createdAt: new Date(Date.now() - 7200000).toISOString(),
      likes: 8,
      isLiked: true,
    },
  ])

  if (!news) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">资讯不存在</h1>
          <Link to="/news">
            <Button>返回资讯列表</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-24">
        {/* 返回按钮 */}
        <Link to="/news">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回资讯列表
          </Button>
        </Link>

        {/* 资讯头部 */}
        <Card className="mb-8 border-none shadow-lg">
          <CardContent className="p-8">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                {news.category}
              </Badge>
              {news.tags.map(tag => (
                <Badge key={tag} variant="outline" className="border-blue-200 text-blue-700">
                  {tag}
                </Badge>
              ))}
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {news.title}
            </h1>

            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              {news.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 mb-6 pb-6 border-b">
              <div className="flex items-center">
                <User className="w-4 h-4 mr-2 text-blue-600" />
                <span className="font-medium">{news.author}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-blue-600" />
                <span>{news.date}</span>
              </div>
              <div className="flex items-center">
                <Eye className="w-4 h-4 mr-2 text-blue-600" />
                <span>1.2k 阅读</span>
              </div>
              <div className="flex items-center">
                <Heart className="w-4 h-4 mr-2 text-blue-600" />
                <span>89 点赞</span>
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Heart className="w-4 h-4 mr-2" />
                点赞
              </Button>
              <Button variant="outline" size="sm">
                <Bookmark className="w-4 h-4 mr-2" />
                收藏
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                分享
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 资讯内容 */}
        <Card className="border-none shadow-md">
          <CardContent className="p-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-8 mb-6">
                {news.content}
              </p>

              {/* 模拟长内容 */}
              <div className="space-y-6 text-gray-700 leading-8">
                <p>
                  随着科技的不断进步，新材料产业正在经历前所未有的快速发展。从石墨烯到纳米材料，从复合材料到智能材料，每一项技术突破都为产业带来了新的机遇。
                </p>

                <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                  技术发展趋势
                </h3>

                <p>
                  2024年，新材料行业呈现出以下显著特点：首先，纳米材料在电子、医疗等领域的应用不断深化；其次，复合材料的性能持续提升，成本逐渐降低；最后，绿色环保材料受到越来越多的关注。
                </p>

                <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                  市场机遇分析
                </h3>

                <p>
                  新能源汽车、航空航天、5G通信等新兴产业的快速发展，为新材料产业带来了巨大的市场需求。据预测，未来五年新材料市场规模将保持年均15%以上的增长率。
                </p>

                <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                  政策支持
                </h3>

                <p>
                  国家高度重视新材料产业发展，出台了一系列扶持政策。包括税收优惠、研发补贴、产业基金等多方面的支持措施，为行业发展创造了良好的政策环境。
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 相关资讯 */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">相关资讯</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {mockNews.filter(n => n.id !== id).slice(0, 2).map(relatedNews => (
              <Link key={relatedNews.id} to={`/news/${relatedNews.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <Badge className="mb-3 bg-blue-100 text-blue-700 hover:bg-blue-100 text-xs">
                      {relatedNews.category}
                    </Badge>
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      {relatedNews.title}
                    </h3>
                    <p className="text-sm text-gray-500 line-clamp-2">
                      {relatedNews.excerpt}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* 评论区 */}
        <div className="mt-12">
          <CommentSection
            contentId={id || ''}
            contentType="news"
            comments={comments}
            onAddComment={(content) => {
              const newComment: Comment = {
                id: Date.now().toString(),
                contentId: id || '',
                contentType: 'news',
                userId: 'current-user',
                userName: '当前用户',
                content,
                createdAt: new Date().toISOString(),
                likes: 0,
                isLiked: false,
              }
              setComments([newComment, ...comments])
            }}
            onLikeComment={(commentId) => {
              setComments(comments.map(c =>
                c.id === commentId ? { ...c, likes: c.likes + 1, isLiked: !c.isLiked } : c
              ))
            }}
            onReplyComment={(commentId, content) => {
              const newReply: Comment = {
                id: Date.now().toString(),
                contentId: id || '',
                contentType: 'news',
                userId: 'current-user',
                userName: '当前用户',
                content,
                createdAt: new Date().toISOString(),
                likes: 0,
                isLiked: false,
              }
              setComments(comments.map(c =>
                c.id === commentId
                  ? { ...c, replies: [...(c.replies || []), newReply] }
                  : c
              ))
            }}
          />
        </div>
      </div>
    </div>
  )
}
