import React, { useState, useRef } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Share2, Link2, Check, MessageCircle, Twitter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

interface ShareButtonsProps {
  title: string
  url?: string
  description?: string
}

export default function ShareButtons({ title, url, description }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)
  const shareUrl = url || window.location.href

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const handleShareWeChat = () => {
    // 微信分享需要调用微信JS-SDK
    alert('请在微信中打开此页面进行分享')
  }

  const handleShareWeibo = () => {
    const weiboUrl = `https://service.weibo.com/share/share.php?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(title)}`
    window.open(weiboUrl, '_blank', 'width=600,height=400')
  }

  const handleShareTwitter = () => {
    const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(title)}`
    window.open(twitterUrl, '_blank', 'width=600,height=400')
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Share2 className="w-4 h-4 mr-2" />
          分享
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>分享到</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          {/* 分享标题 */}
          <p className="text-sm text-gray-600 truncate">{title}</p>

          {/* 社交平台 */}
          <div className="grid grid-cols-4 gap-4">
            <button
              onClick={handleShareWeChat}
              className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-gray-100 transition"
            >
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs text-gray-600">微信</span>
            </button>
            <button
              onClick={handleShareWeibo}
              className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-gray-100 transition"
            >
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">微</span>
              </div>
              <span className="text-xs text-gray-600">微博</span>
            </button>
            <button
              onClick={handleShareTwitter}
              className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-gray-100 transition"
            >
              <div className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center">
                <Twitter className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs text-gray-600">Twitter</span>
            </button>
            <button
              onClick={handleCopyLink}
              className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-gray-100 transition"
            >
              <div className="w-12 h-12 bg-gray-500 rounded-full flex items-center justify-center">
                {copied ? <Check className="w-6 h-6 text-white" /> : <Link2 className="w-6 h-6 text-white" />}
              </div>
              <span className="text-xs text-gray-600">{copied ? '已复制' : '复制链接'}</span>
            </button>
          </div>

          {/* 二维码 */}
          <div className="flex flex-col items-center py-4 border-t">
            <p className="text-sm text-gray-500 mb-3">扫码分享</p>
            <div className="p-3 bg-white rounded-lg border">
              <QRCodeSVG value={shareUrl} size={120} level="H" />
            </div>
            <p className="text-xs text-gray-400 mt-2">微信扫一扫分享</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}