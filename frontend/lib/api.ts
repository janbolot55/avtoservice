import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios'
import { useAuthStore } from '@/store/authStore'

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'

export const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
})

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = useAuthStore.getState().accessToken
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

let isRefreshing = false
let failedQueue: Array<{
  resolve: (value: unknown) => void
  reject: (error: unknown) => void
}> = []

function processQueue(error: unknown, token: string | null) {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error)
    else resolve(token)
  })
  failedQueue = []
}

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean }

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        }).then((token) => {
          if (originalRequest.headers) originalRequest.headers.Authorization = `Bearer ${token}`
          return api(originalRequest)
        })
      }

      originalRequest._retry = true
      isRefreshing = true

      const { refreshToken, updateTokens, logout } = useAuthStore.getState()

      if (!refreshToken) {
        logout()
        isRefreshing = false
        return Promise.reject(error)
      }

      try {
        const { data } = await axios.post(`${BASE_URL}/auth/refresh`, { refreshToken })
        updateTokens(data.data.accessToken, data.data.refreshToken)
        processQueue(null, data.data.accessToken)

        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${data.data.accessToken}`
        }
        return api(originalRequest)
      } catch (refreshError) {
        processQueue(refreshError, null)
        logout()
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  }
)

export const authApi = {
  register: (data: { email: string; password: string; firstName: string; lastName: string; phone?: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  logout: (refreshToken: string) =>
    api.post('/auth/logout', { refreshToken }),
  me: () => api.get('/auth/me'),
}

export const userApi = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data: Partial<{ firstName: string; lastName: string; phone: string; avatar: string }>) =>
    api.patch('/users/profile', data),
  getCars: () => api.get('/users/cars'),
  addCar: (data: Record<string, unknown>) => api.post('/users/cars', data),
  updateCar: (id: string, data: Record<string, unknown>) => api.put(`/users/cars/${id}`, data),
  deleteCar: (id: string) => api.delete(`/users/cars/${id}`),
  getNotifications: () => api.get('/users/notifications'),
  markNotificationRead: (id: string) => api.patch(`/users/notifications/${id}/read`),
}

export const bookingApi = {
  getSlots: (date: string) => api.get('/bookings/slots', { params: { date } }),
  create: (data: Record<string, unknown>) => api.post('/bookings', data),
  getMyBookings: (params?: Record<string, unknown>) => api.get('/bookings/my', { params }),
  getById: (id: string) => api.get(`/bookings/${id}`),
  cancel: (id: string) => api.patch(`/bookings/${id}/cancel`),
  getAll: (params?: Record<string, unknown>) => api.get('/bookings', { params }),
}

export const serviceApi = {
  getAll: (params?: Record<string, unknown>) => api.get('/services', { params }),
  getById: (id: string) => api.get(`/services/${id}`),
  create: (data: Record<string, unknown>) => api.post('/services', data),
  update: (id: string, data: Record<string, unknown>) => api.put(`/services/${id}`, data),
  delete: (id: string) => api.delete(`/services/${id}`),
}

export const orderApi = {
  getMyOrders: (params?: Record<string, unknown>) => api.get('/orders/my', { params }),
  getAll: (params?: Record<string, unknown>) => api.get('/orders', { params }),
  getById: (id: string) => api.get(`/orders/${id}`),
  create: (data: Record<string, unknown>) => api.post('/orders', data),
  update: (id: string, data: Record<string, unknown>) => api.patch(`/orders/${id}`, data),
}

export const adminApi = {
  getStats: () => api.get('/admin/stats'),
  getUsers: (params?: Record<string, unknown>) => api.get('/admin/users', { params }),
  updateUserStatus: (id: string, isActive: boolean) => api.patch(`/admin/users/${id}/status`, { isActive }),
  updateUserRole: (id: string, role: string) => api.patch(`/admin/users/${id}/role`, { role }),
  getReviews: (params?: Record<string, unknown>) => api.get('/admin/reviews', { params }),
  updateReview: (id: string, data: Record<string, unknown>) => api.patch(`/admin/reviews/${id}`, data),
}

export const messageApi = {
  getConversations: () => api.get('/messages/conversations'),
  getOrderMessages: (orderId: string) => api.get(`/messages/order/${orderId}`),
  sendMessage: (orderId: string, content: string) => api.post(`/messages/order/${orderId}`, { content }),
  getAllMessages: (params?: Record<string, unknown>) => api.get('/messages', { params }),
}
