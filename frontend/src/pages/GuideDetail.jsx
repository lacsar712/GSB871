import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaEye, FaHeart, FaUser, FaCalendar, FaArrowLeft, FaComment } from 'react-icons/fa'
import ReactMarkdown from 'react-markdown'
import { guidesAPI } from '../api'

export default function GuideDetail() {
  const { id } = useParams()
  const [guide, setGuide] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchGuide()
  }, [id])

  const fetchGuide = async () => {
    try {
      const response = await guidesAPI.getDetail(id)
      if (response.success) {
        setGuide(response.data)
      }
    } catch (error) {
      console.error('Failed to fetch guide:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto glass-effect rounded-2xl p-8 animate-pulse">
          <div className="h-8 bg-gray-300 rounded mb-4"></div>
          <div className="h-4 bg-gray-300 rounded mb-2"></div>
          <div className="h-4 bg-gray-300 rounded"></div>
        </div>
      </div>
    )
  }

  if (!guide) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">攻略不存在</h2>
        <Link to="/guides" className="btn-primary">返回攻略列表</Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Link to="/guides" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
        <FaArrowLeft /> 返回列表
      </Link>

      <motion.article
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto glass-effect rounded-2xl overflow-hidden"
      >
        {guide.cover_image && (
          <div className="h-96 overflow-hidden">
            <img 
              src={guide.cover_image} 
              alt={guide.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">{guide.title}</h1>
          
          <div className="flex items-center justify-between mb-6 pb-6 border-b">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-gray-700">
                <FaUser />
                <span className="font-medium">{guide.nickname || guide.username}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <FaCalendar />
                <span>{new Date(guide.created_at).toLocaleDateString('zh-CN')}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-gray-600">
              <span className="flex items-center gap-2">
                <FaEye /> {guide.view_count}
              </span>
              <span className="flex items-center gap-2">
                <FaHeart className="text-red-500" /> {guide.like_count}
              </span>
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            <ReactMarkdown>{guide.content}</ReactMarkdown>
          </div>
        </div>
      </motion.article>

      {guide.comments && guide.comments.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto mt-8 glass-effect rounded-2xl p-8"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <FaComment /> 评论 ({guide.comments.length})
          </h2>
          
          <div className="space-y-4">
            {guide.comments.map((comment) => (
              <div key={comment.id} className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <FaUser className="text-gray-400" />
                  <span className="font-medium text-gray-800">{comment.nickname || comment.username}</span>
                  <span className="text-sm text-gray-500">
                    {new Date(comment.created_at).toLocaleDateString('zh-CN')}
                  </span>
                </div>
                <p className="text-gray-700 pl-8">{comment.content}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
