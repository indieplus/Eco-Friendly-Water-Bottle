export interface Product {
  id: number
  name: string
  price: number
  originalPrice: number
  rating: number
  reviews: number
  image: string
  colors: string[]
  features: string[]
  badge: string
  category?: string
  stock?: number
  description?: string
}

export interface Testimonial {
  id: number
  name: string
  role: string
  location: string
  avatar: string
  rating: number
  text: string
  verified: boolean
}

export interface NewsletterFormData {
  email: string
  firstName: string
  interests: string[]
}

export interface ABTestConfig {
  variants: string[]
  weights: number[]
  description: string
}

export interface ConversionData {
  testName: string
  variant: string
  action: string
  timestamp: string
  userId: string
  sessionId: string
}

export interface User {
  id: string
  email: string
  firstName: string
  lastName?: string
  role: 'user' | 'admin'
  preferences: {
    newsletter: boolean
    cookieConsent: boolean
  }
  createdAt: string
  lastLogin?: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginationParams {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}
