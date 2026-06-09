import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaPenNib, FaImage } from 'react-icons/fa'
import { guidesAPI, attractionsAPI } from '../api'
import { useAuth } from '../context/AuthContext'

export default function CreateGuide() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [coverImage, setCoverImage] = useState('')
  const [attractionId, setAttractionId] = useState('')
  const [attractions, setAttractions] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    fetchAttractions()
  }, [isAuthenticated])

  const fetchAttractions = async () => {
    try {
      const response = await attractionsAPI.getList({ limit: 20 })
      if (response.success) {
        setAttractions(response.data)
      }
    } catch (error) {
      console.error('Failed to fetch attractions:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!title.trim() || !content.trim()) {
      setError('标题和内容不能为空')
      return
    }

    setLoading(true)

    try {
      const response = await guidesAPI.create({
        title,
        content,
        cover_image: coverImage || null,
        attraction_id: attractionId || null
      })
      
      if (response.success) {
        navigate(`/guides/${response.data.id}`)
      } else {
        setError(response.message || '发布失败')
      }
    } catch (err) {
      setError(err.response?.data?.message || '发布失败，请稍后重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto glass-effect rounded-2xl p-8"
      >
        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2 flex items-center gap-3">
            <FaPenNib /> 发布攻略
          </h1>
          <p className="text-gray-600">分享您的旅行经验，帮助更多人探索衡水</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">攻略标题 *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="给您的攻略起个吸引人的标题"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2 flex items-center gap-2">
              <FaImage /> 封面图片 URL（选填）
            </label>
            <input
              type="url"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">关联景点（选填）</label>
            <select
              value={attractionId}
              onChange={(e) => setAttractionId(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="">不关联景点</option>
              {attractions.map((attraction) => (
                <option key={attraction.id} value={attraction.id}>
                  {attraction.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">攻略内容 * （支持 Markdown 格式）</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows="16"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono"
              placeholder="分享您的旅行经历、实用建议、美食推荐等...&#10;&#10;可以使用 Markdown 格式：&#10;# 标题&#10;## 二级标题&#10;**加粗文字**&#10;*斜体文字*"
              required
            />
            <p className="text-sm text-gray-500 mt-2">
              提示：您可以使用 Markdown 语法来丰富文章格式
            </p>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary py-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? '发布中...' : '发布攻略'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/guides')}
              className="flex-1 btn-secondary py-4"
            >
              取消
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
