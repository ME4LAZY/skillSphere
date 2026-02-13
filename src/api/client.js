import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL || '/api'

export const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('skillsphere_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('skillsphere_token')
      localStorage.removeItem('skillsphere_user')
      window.location.href = '/'
    }
    return Promise.reject(err)
  }
)

// Auth
export const requestOtp = (data) => api.post('/auth/request-otp', data)
export const verifyOtp = (data) => api.post('/auth/verify-otp', data)

// Users
export const getMe = () => api.get('/users/me')
export const updateProfile = (data) => api.patch('/users/me', data)

// Posts
export const getPosts = () => api.get('/posts')
export const createPost = (data) => api.post('/posts', data)
export const updatePost = (id, data) => api.patch(`/posts/${id}`, data)
export const deletePost = (id) => api.delete(`/posts/${id}`)
export const togglePostLike = (id) => api.post(`/posts/${id}/like`)

// Skills
export const getSkills = () => api.get('/skills')

// HR Profiles
export const getHRProfiles = () => api.get('/hr-profiles')

// Messages
export const getConversation = (otherId) => api.get(`/messages/conversation/${otherId}`)
export const sendMessage = (data) => api.post('/messages/send', data)
