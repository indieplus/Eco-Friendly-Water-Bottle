import axios, { AxiosInstance, AxiosResponse } from 'axios'
import { ApiResponse, Product, User, NewsletterFormData } from '@/types'

class ApiClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('auth_token')
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
        return config
      },
      (error) => Promise.reject(error)
    )

    // Response interceptor
    this.client.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('auth_token')
          window.location.href = '/login'
        }
        return Promise.reject(error)
      }
    )
  }

  // Products API
  async getProducts(): Promise<ApiResponse<Product[]>> {
    const response = await this.client.get('/products')
    return response.data
  }

  async getProduct(id: number): Promise<ApiResponse<Product>> {
    const response = await this.client.get(`/products/${id}`)
    return response.data
  }

  // Auth API
  async login(email: string, password: string): Promise<ApiResponse<{ token: string; user: User }>> {
    const response = await this.client.post('/auth/login', { email, password })
    return response.data
  }

  async register(userData: Partial<User>): Promise<ApiResponse<{ token: string; user: User }>> {
    const response = await this.client.post('/auth/register', userData)
    return response.data
  }

  // Newsletter API
  async subscribeNewsletter(data: NewsletterFormData): Promise<ApiResponse<{ message: string }>> {
    const response = await this.client.post('/newsletter/subscribe', data)
    return response.data
  }

  // A/B Testing API
  async trackConversion(data: any): Promise<ApiResponse<{ success: boolean }>> {
    const response = await this.client.post('/ab-test/conversion', data)
    return response.data
  }

  // Health check
  async healthCheck(): Promise<ApiResponse<{ status: string; timestamp: string }>> {
    const response = await this.client.get('/health')
    return response.data
  }
}

export const apiClient = new ApiClient()
