import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const authAPI = {
  login: (username, password) => api.post('/auth/login.php', { username, password }),
  register: (username, password, email, nickname) => 
    api.post('/auth/register.php', { username, password, email, nickname })
}

export const attractionsAPI = {
  getList: (params) => api.get('/attractions/list.php', { params }),
  getDetail: (id) => api.get(`/attractions/detail.php?id=${id}`)
}

export const guidesAPI = {
  getList: (params) => api.get('/guides/list.php', { params }),
  getDetail: (id) => api.get(`/guides/detail.php?id=${id}`),
  create: (data) => api.post('/guides/create.php', data)
}

export default api
