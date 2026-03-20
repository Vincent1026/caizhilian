import { apiClient } from './request'
import { API_ENDPOINTS, ApiResponse, PaginatedResponse } from './config'
import { News, Event, Company, Expert, Achievement, Comment, User } from '@/types'

// ==================== 认证服务 ====================
export const authService = {
  // 登录
  login: (email: string, password: string) =>
    apiClient.post<{ user: User; token: string }>(
      API_ENDPOINTS.AUTH.LOGIN,
      { email, password }
    ),

  // 注册
  register: (name: string, email: string, password: string) =>
    apiClient.post<{ user: User; token: string }>(
      API_ENDPOINTS.AUTH.REGISTER,
      { name, email, password }
    ),

  // 登出
  logout: () =>
    apiClient.post(API_ENDPOINTS.AUTH.LOGOUT),

  // 获取当前用户信息
  getMe: () =>
    apiClient.get<User>(API_ENDPOINTS.AUTH.ME),

  // 刷新 token
  refreshToken: () =>
    apiClient.post<{ token: string }>(API_ENDPOINTS.AUTH.REFRESH),
}

// ==================== 新闻服务 ====================
export const newsService = {
  // 获取新闻列表
  getNewsList: (params?: { page?: number; pageSize?: number; category?: string }) =>
    apiClient.get<PaginatedResponse<News>>(API_ENDPOINTS.NEWS.LIST, { params }),

  // 获取新闻详情
  getNewsDetail: (id: string) =>
    apiClient.get<News>(API_ENDPOINTS.NEWS.DETAIL(id)),

  // 获取新闻评论
  getNewsComments: (id: string) =>
    apiClient.get<Comment[]>(API_ENDPOINTS.NEWS.COMMENTS(id)),
}

// ==================== 活动服务 ====================
export const eventService = {
  // 获取活动列表
  getEventsList: (params?: { page?: number; pageSize?: number; type?: string }) =>
    apiClient.get<PaginatedResponse<Event>>(API_ENDPOINTS.EVENTS.LIST, { params }),

  // 获取活动详情
  getEventDetail: (id: string) =>
    apiClient.get<Event>(API_ENDPOINTS.EVENTS.DETAIL(id)),

  // 活动报名
  registerEvent: (id: string, data: { name: string; phone: string; email: string; company?: string; position?: string }) =>
    apiClient.post(API_ENDPOINTS.EVENTS.REGISTER(id), data),
}

// ==================== 企业服务 ====================
export const companyService = {
  // 获取企业列表
  getCompaniesList: (params?: { page?: number; pageSize?: number; field?: string }) =>
    apiClient.get<PaginatedResponse<Company>>(API_ENDPOINTS.COMPANIES.LIST, { params }),

  // 获取企业详情
  getCompanyDetail: (id: string) =>
    apiClient.get<Company>(API_ENDPOINTS.COMPANIES.DETAIL(id)),
}

// ==================== 专家服务 ====================
export const expertService = {
  // 获取专家列表
  getExpertsList: (params?: { page?: number; pageSize?: number; specialty?: string }) =>
    apiClient.get<PaginatedResponse<Expert>>(API_ENDPOINTS.EXPERTS.LIST, { params }),

  // 获取专家详情
  getExpertDetail: (id: string) =>
    apiClient.get<Expert>(API_ENDPOINTS.EXPERTS.DETAIL(id)),
}

// ==================== 成果服务 ====================
export const achievementService = {
  // 获取成果列表
  getAchievementsList: (params?: { page?: number; pageSize?: number; category?: string }) =>
    apiClient.get<PaginatedResponse<Achievement>>(API_ENDPOINTS.ACHIEVEMENTS.LIST, { params }),

  // 获取成果详情
  getAchievementDetail: (id: string) =>
    apiClient.get<Achievement>(API_ENDPOINTS.ACHIEVEMENTS.DETAIL(id)),
}

// ==================== 评论服务 ====================
export const commentService = {
  // 创建评论
  createComment: (data: {
    contentId: string
    contentType: 'news' | 'event' | 'achievement'
    content: string
  }) =>
    apiClient.post<Comment>(API_ENDPOINTS.COMMENTS.CREATE, data),

  // 点赞评论
  likeComment: (id: string) =>
    apiClient.post<{ likes: number }>(API_ENDPOINTS.COMMENTS.LIKE(id)),

  // 回复评论
  replyComment: (data: {
    parentId: string
    contentId: string
    contentType: 'news' | 'event' | 'achievement'
    content: string
  }) =>
    apiClient.post<Comment>(API_ENDPOINTS.COMMENTS.REPLY, data),
}

// ==================== 联系服务 ====================
export const contactService = {
  // 提交联系表单
  submitContactForm: (data: {
    name: string
    email: string
    phone?: string
    subject: string
    message: string
  }) =>
    apiClient.post(API_ENDPOINTS.CONTACT.SUBMIT, data),
}

// ==================== 搜索服务 ====================
export const searchService = {
  // 搜索内容
  search: (params: {
    q: string
    type?: 'all' | 'news' | 'event' | 'company' | 'expert' | 'achievement'
    page?: number
    pageSize?: number
  }) =>
    apiClient.get<PaginatedResponse<any>>(API_ENDPOINTS.SEARCH.QUERY, { params }),
}
