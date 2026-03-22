import React, { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Bot, User, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

interface Message {
  id: string
  role: 'user' | 'bot'
  content: string
  timestamp: Date
}

const faqList = [
  { q: '如何注册成为会员？', a: '点击右上角"注册"按钮，填写基本信息即可完成注册。VIP会员可在个人中心升级。' },
  { q: '如何发布企业信息？', a: '企业用户登录后，在用户中心可以发布和管理企业信息，包括产品、联系方式等。' },
  { q: '如何下载行业报告？', a: '免费报告可直接下载，付费报告需要VIP会员权限。在报告详情页点击下载按钮即可。' },
  { q: '如何参加行业活动？', a: '在活动详情页点击"立即报名"，填写报名信息后即可参加。部分活动需要审核。' },
  { q: '平台有哪些服务？', a: '我们提供行业资讯、智库服务（报告、企业库、成果库、专家库）、需求对接、会议活动等核心服务。' },
]

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'bot',
      content: '您好！我是材智链智能客服，有什么可以帮您的吗？',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const findAnswer = (question: string): string => {
    const lowerQ = question.toLowerCase()
    
    // 匹配FAQ
    for (const faq of faqList) {
      if (lowerQ.includes(faq.q.slice(0, 4)) || faq.q.toLowerCase().includes(lowerQ.slice(0, 4))) {
        return faq.a
      }
    }

    // 关键词匹配
    if (lowerQ.includes('注册') || lowerQ.includes('登录')) {
      return '点击右上角"注册/登录"按钮即可。注册后可享受收藏、评论、报名等更多功能。'
    }
    if (lowerQ.includes('报告') || lowerQ.includes('下载')) {
      return '行业报告可在"智库服务-行业报告"页面查看。免费报告可直接下载，付费报告需要VIP权限。'
    }
    if (lowerQ.includes('活动') || lowerQ.includes('会议')) {
      return '您可以在"会议活动"页面查看即将举办的行业活动，点击报名即可参加。'
    }
    if (lowerQ.includes('企业') || lowerQ.includes('公司')) {
      return '企业库收录了2000+新材料企业，您可以在"智库服务-企业库"中搜索和筛选。'
    }
    if (lowerQ.includes('专家')) {
      return '专家库汇聚了500+行业专家，您可以在"智库服务-专家库"查看专家信息并进行咨询。'
    }
    if (lowerQ.includes('会员') || lowerQ.includes('vip')) {
      return 'VIP会员可享受：无限报告下载、专家咨询优惠、活动优先报名等专属权益。在个人中心可升级会员。'
    }

    return '抱歉，我暂时无法回答这个问题。您可以尝试换个方式提问，或联系人工客服：400-888-8888'
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // 模拟AI回复延迟
    await new Promise(resolve => setTimeout(resolve, 1000))

    const answer = findAnswer(input)
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'bot',
      content: answer,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, botMessage])
    setIsTyping(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleFaqClick = (question: string) => {
    setInput(question)
    handleSend()
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition z-50"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    )
  }

  return (
    <Card className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-2rem)] shadow-2xl z-50">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-blue-600 text-white rounded-t-lg">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5" />
          <CardTitle className="text-base">智能客服</CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-white hover:bg-blue-700" onClick={() => setMessages([])}>
            <RefreshCw className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-white hover:bg-blue-700" onClick={() => setIsOpen(false)}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {/* 消息列表 */}
        <div className="h-80 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'bot' && (
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-blue-600" />
                </div>
              )}
              <div className={`max-w-[70%] p-3 rounded-lg ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                <p className="text-sm">{msg.content}</p>
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-2">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-blue-600" />
              </div>
              <div className="bg-gray-100 p-3 rounded-lg">
                <p className="text-sm text-gray-500">正在输入...</p>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* 快捷问题 */}
        {messages.length <= 2 && (
          <div className="px-4 py-2 border-t bg-gray-50">
            <p className="text-xs text-gray-500 mb-2">常见问题</p>
            <div className="flex flex-wrap gap-2">
              {faqList.slice(0, 3).map((faq, i) => (
                <button
                  key={i}
                  onClick={() => handleFaqClick(faq.q)}
                  className="text-xs px-2 py-1 bg-white border rounded-full hover:bg-blue-50 hover:border-blue-300 transition"
                >
                  {faq.q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 输入框 */}
        <div className="p-3 border-t flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入您的问题..."
            className="flex-1"
          />
          <Button onClick={handleSend} disabled={!input.trim()} className="bg-blue-600 hover:bg-blue-700">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}