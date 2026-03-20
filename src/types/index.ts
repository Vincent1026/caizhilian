export interface User {
  id: string
  name: string
  email: string
  memberType: 'free' | 'vip' | 'enterprise'
  avatar?: string
}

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
}

export interface Report {
  id: string
  title: string
  description: string
  publishDate: string
  category: string
  price?: number
  isFree: boolean
  pages: number
  fileSize: string
}

export interface Company {
  id: string
  name: string
  industry: string
  scale: string
  description: string
  location: string
  established: string
  logo?: string
  tags: string[]
  field: string
}

export interface Achievement {
  id: string
  title: string
  description: string
  type: '专利' | '技术' | '产品'
  organization: string
  date: string
  status: '已认证' | '待认证'
  category: string
  author: string
}

export interface Expert {
  id: string
  name: string
  title: string
  organization: string
  expertise: string[]
  bio: string
  avatar?: string
  rating: number
  description: string
  education: string
  experience: string
  specialties: string[]
}

export interface Requirement {
  id: string
  title: string
  description: string
  category: string
  type: '供应' | '需求'
  organization: string
  contact: string
  deadline?: string
  status: 'open' | 'closed'
  postDate: string
}

export interface Event {
  id: string
  title: string
  description: string
  date: string
  location: string
  type: '会议' | '展览' | '论坛' | '培训' | '研讨会'
  capacity: number
  registered: number
  price?: number
  isFree: boolean
  coverImage?: string
  participants: number
}

export interface MenuItem {
  label: string
  path: string
  icon?: string
  children?: MenuItem[]
}

export interface Comment {
  id: string
  contentId: string
  contentType: 'news' | 'event' | 'achievement'
  userId: string
  userName: string
  userAvatar?: string
  content: string
  createdAt: string
  likes: number
  isLiked: boolean
  replies?: Comment[]
}
