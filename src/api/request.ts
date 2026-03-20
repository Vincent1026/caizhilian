import { API_CONFIG, ApiResponse } from './config'

// HTTP 请求方法类型
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

// 请求配置接口
interface RequestConfig extends RequestInit {
  timeout?: number
  params?: Record<string, any>
}

// 请求拦截器类型
type RequestInterceptor = (config: RequestConfig) => RequestConfig | Promise<RequestConfig>

// 响应拦截器类型
type ResponseInterceptor = (response: Response, config: RequestConfig) => Response | Promise<Response>

class ApiClient {
  private baseURL: string
  private timeout: number
  private enableLogging: boolean
  private requestInterceptors: RequestInterceptor[] = []
  private responseInterceptors: ResponseInterceptor[] = []

  constructor() {
    this.baseURL = API_CONFIG.baseURL
    this.timeout = API_CONFIG.timeout
    this.enableLogging = API_CONFIG.enableLogging
  }

  // 添加请求拦截器
  useRequestInterceptor(interceptor: RequestInterceptor) {
    this.requestInterceptors.push(interceptor)
  }

  // 添加响应拦截器
  useResponseInterceptor(interceptor: ResponseInterceptor) {
    this.responseInterceptors.push(interceptor)
  }

  // 构建完整 URL
  private buildURL(endpoint: string, params?: Record<string, any>): string {
    let url = `${this.baseURL}${endpoint}`
    
    if (params) {
      const searchParams = new URLSearchParams()
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(key, String(value))
        }
      })
      const queryString = searchParams.toString()
      if (queryString) {
        url += `?${queryString}`
      }
    }
    
    return url
  }

  // 执行请求
  private async request<T>(
    method: HttpMethod,
    endpoint: string,
    config: RequestConfig = {}
  ): Promise<ApiResponse<T>> {
    const {
      timeout = this.timeout,
      params,
      body,
      headers = {},
      ...restConfig
    } = config

    // 构建请求配置
    let requestConfig: RequestConfig = {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
      ...restConfig,
    }

    // 应用请求拦截器
    for (const interceptor of this.requestInterceptors) {
      requestConfig = await interceptor(requestConfig)
    }

    // 构建完整 URL
    const url = this.buildURL(endpoint, params)

    // 记录请求日志
    if (this.enableLogging) {
      console.log(`[API Request] ${method} ${url}`, { body, params })
    }

    try {
      // 创建超时控制器
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), timeout)

      // 执行请求
      const response = await fetch(url, {
        ...requestConfig,
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      // 应用响应拦截器
      let processedResponse = response
      for (const interceptor of this.responseInterceptors) {
        processedResponse = await interceptor(processedResponse, requestConfig)
      }

      // 处理响应
      if (!processedResponse.ok) {
        const errorData = await processedResponse.json().catch(() => ({}))
        throw new Error(errorData.message || `HTTP Error: ${processedResponse.status}`)
      }

      const data = await processedResponse.json()

      // 记录响应日志
      if (this.enableLogging) {
        console.log(`[API Response] ${method} ${url}`, data)
      }

      return data
    } catch (error: any) {
      // 记录错误日志
      if (this.enableLogging) {
        console.error(`[API Error] ${method} ${url}`, error)
      }

      if (error.name === 'AbortError') {
        throw new Error('请求超时，请稍后重试')
      }

      throw error
    }
  }

  // GET 请求
  async get<T>(endpoint: string, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>('GET', endpoint, config)
  }

  // POST 请求
  async post<T>(endpoint: string, data?: any, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>('POST', endpoint, { ...config, body: data })
  }

  // PUT 请求
  async put<T>(endpoint: string, data?: any, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>('PUT', endpoint, { ...config, body: data })
  }

  // DELETE 请求
  async delete<T>(endpoint: string, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>('DELETE', endpoint, config)
  }

  // PATCH 请求
  async patch<T>(endpoint: string, data?: any, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>('PATCH', endpoint, { ...config, body: data })
  }
}

// 创建并导出 API 客户端实例
export const apiClient = new ApiClient()

// 添加默认的请求拦截器（添加 token）
apiClient.useRequestInterceptor(async (config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    }
  }
  return config
})

// 添加默认的响应拦截器（处理 token 过期）
apiClient.useResponseInterceptor(async (response, config) => {
  if (response.status === 401) {
    // Token 过期，清除本地存储并跳转到登录页
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = '/login'
  }
  return response
})
