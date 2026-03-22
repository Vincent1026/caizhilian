// 用户相关
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'user' | 'vip' | 'enterprise' | 'admin'
  company?: string
  phone?: string
  bio?: string
  createdAt: string
  // VIP相关
  membershipLevel?: 'free' | 'vip' | 'enterprise'
  membershipExpiry?: string
  // 统计
  favoritesCount?: number
  historyCount?: number
}

// 用户资料编辑
export interface UserProfile {
  name: string
  email: string
  phone?: string
  company?: string
  bio?: string
  avatar?: string
}

// 收藏
export interface Favorite {
  id: string
  userId: string
  targetType: 'news' | 'report' | 'company' | 'achievement' | 'expert' | 'event'
  targetId: string
  targetTitle: string
  createdAt: string
}

// 浏览历史
export interface BrowseHistory {
  id: string
  userId: string
  targetType: 'news' | 'report' | 'company' | 'achievement' | 'expert' | 'event'
  targetId: string
  targetTitle: string
  visitedAt: string
}

// 消息通知
export interface Notification {
  id: string
  userId: string
  type: 'system' | 'activity' | 'comment' | 'like' | 'follow'
  title: string
  content: string
  isRead: boolean
  link?: string
  createdAt: string
}

// 站内消息
export interface Message {
  id: string
  fromUserId: string
  fromUserName: string
  toUserId: string
  title: string
  content: string
  isRead: boolean
  createdAt: string
}

// 资讯
export interface News {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  tags: string[]
  category: string
  coverImage?: string
  views?: number
  likes?: number
  comments?: number
}

// 报告
export interface Report {
  id: string
  title: string
  summary: string
  description?: string
  author: string
  date: string
  publishDate?: string
  category: string
  tags: string[]
  downloads: number
  pages: number
  fileSize?: string
  isFree: boolean
  price?: number
}

// 企业
export interface Company {
  id: string
  name: string
  industry: string
  field?: string
  location: string
  description: string
  products: string[]
  contacts: {
    phone?: string
    email?: string
    website?: string
    address?: string
  }
  tags: string[]
  verified: boolean
  employees?: string
  founded?: string
  scale?: string
  established?: string
}

// 成果
export interface Achievement {
  id: string
  title: string
  description: string
  field: string
  category?: string
  type?: string
  status: 'research' | 'testing' | 'transformed'
  institution: string
  organization?: string
  researchers: string[]
  date: string
  tags: string[]
  patentNumber?: string
  author?: string
}

// 专家
export interface Expert {
  id: string
  name: string
  title: string
  institution: string
  organization?: string
  fields: string[]
  expertise?: string[]
  specialties?: string[]
  bio: string
  description?: string
  achievements: string[]
  avatar?: string
  rating: number
  reviewCount: number
  education?: string
  experience?: string
  contacts?: {
    email?: string
    phone?: string
  }
}

// 需求
export interface Requirement {
  id: string
  type: 'demand' | 'supply'
  title: string
  description: string
  category: string
  company: string
  organization?: string
  contact: string
  phone: string
  email: string
  date: string
  postDate?: string
  deadline?: string
  status: 'open' | 'matched' | 'closed'
  tags: string[]
}

// 活动
export interface Event {
  id: string
  title: string
  description: string
  type: string
  date: string
  time: string
  location: string
  organizer: string
  capacity: number
  registered: number
  isFree: boolean
  price?: number
  tags: string[]
  coverImage?: string
  participants?: number
}

// 菜单项
export interface MenuItem {
  label: string
  path?: string
  children?: MenuItem[]
}

// 搜索结果
export interface SearchResult {
  type: 'news' | 'report' | 'company' | 'achievement' | 'expert' | 'event'
  id: string
  title: string
  description: string
  tags?: string[]
  date?: string
}

// 图表数据
export interface ChartData {
  name: string
  value: number
  [key: string]: string | number
}

// 统计数据
export interface Statistics {
  totalCompanies: number
  totalExperts: number
  totalAchievements: number
  totalReports: number
  monthlyGrowth: number
  activeUsers: number
}

// 评论
export interface Comment {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  content: string
  createdAt: string
  likes: number
  isLiked: boolean
  replies?: Comment[]
  contentId?: string
  contentType?: string
}