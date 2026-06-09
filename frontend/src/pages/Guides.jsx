import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaEye, FaHeart, FaUser, FaCalendar } from 'react-icons/fa'
import { guidesAPI } from '../api'

export default function Guides() {
  const [guides, setGuides] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchGuides()
  }, [])

  const fetchGuides = async () => {
    try {
      const response = await guidesAPI.getList({ limit: 20 })
      if (response.success) {
        setGuides(response.data)
      }
    } catch (error) {
      console.error('Failed to fetch guides:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-bold gradient-text mb-4">旅游攻略</h1>
        <p className="text-gray-600 text-lg">发现更多旅行故事和实用建议</p>
      </motion.div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="glass-effect rounded-2xl p-6 animate-pulse">
              <div className="bg-gray-300 h-40 rounded-lg mb-4"></div>
              <div className="h-6 bg-gray-300 rounded mb-2"></div>
              <div className="h-4 bg-gray-300 rounded"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide, index) => (
            <motion.div
              key={guide.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <Link to={`/guides/${guide.id}`}>
                <div className="glass-effect rounded-2xl overflow-hidden card-hover h-full flex flex-col">
                  {guide.cover_image && (
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={guide.cover_image} 
                        alt={guide.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                    </div>
                  )}
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold mb-3 text-gray-800 line-clamp-2">{guide.title}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-3 flex-grow">{guide.content.substring(0, 120)}...</p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t">
                      <div className="flex items-center gap-2">
                        <FaUser />
                        <span>{guide.nickname || guide.username}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <FaEye /> {guide.view_count}
                        </span>
                        <span className="flex items-center gap-1">
                          <FaHeart className="text-red-500" /> {guide.like_count}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-2">
                      <FaCalendar />
                      <span>{new Date(guide.created_at).toLocaleDateString('zh-CN')}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
