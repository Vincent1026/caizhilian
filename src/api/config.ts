// API 配置文件
export const API_CONFIG = {
  // API 基础 URL - 根据环境切换
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  
  // 请求超时时间（毫秒）
  timeout: 30000,
  
  // 是否启用请求日志
  enableLogging: import.meta.env.DEV,
}

// API 端点定义
export const API_ENDPOINTS = {
  // 认证相关
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },
  
  // 新闻相关
  NEWS: {
    LIST: '/news',
    DETAIL: (id: string) => `/news/${id}`,
    COMMENTS: (id: string) => `/news/${id}/comments`,
  },
  
  // 活动相关
  EVENTS: {
    LIST: '/events',
    DETAIL: (id: string) => `/events/${id}`,
    REGISTER: (id: string) => `/events/${id}/register`,
  },
  
  // 企业相关
  COMPANIES: {
    LIST: '/companies',
    DETAIL: (id: string) => `/companies/${id}`,
  },
  
  // 专家相关
  EXPERTS: {
    LIST: '/experts',
    DETAIL: (id: string) => `/experts/${id}`,
  },
  
  // 成果相关
  ACHIEVEMENTS: {
    LIST: '/achievements',
    DETAIL: (id: string) => `/achievements/${id}`,
  },
  
  // 评论相关
  COMMENTS: {
    CREATE: '/comments',
    LIKE: (id: string) => `/comments/${id}/like`,
    REPLY: '/comments/reply',
  },
  
  // 联系相关
  CONTACT: {
    SUBMIT: '/contact',
  },
  
  // 搜索相关
  SEARCH: {
    QUERY: '/search',
  },
}

// 通用 API 响应类型
export interface ApiResponse<T = any> {
  success: boolean
  data: T
  message?: string
  errors?: Record<string, string[]>
}

// 分页响应类型
export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}
