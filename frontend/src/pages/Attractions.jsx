import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaStar, FaEye } from 'react-icons/fa'
import { attractionsAPI } from '../api'

export default function Attractions() {
  const [attractions, setAttractions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAttractions()
  }, [])

  const fetchAttractions = async () => {
    try {
      const response = await attractionsAPI.getList({ limit: 20 })
      if (response.success) {
        setAttractions(response.data)
      }
    } catch (error) {
      console.error('Failed to fetch attractions:', error)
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
        <h1 className="text-5xl font-bold gradient-text mb-4">热门景点</h1>
        <p className="text-gray-600 text-lg">探索衡水最美的风景</p>
      </motion.div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="glass-effect rounded-2xl p-6 animate-pulse">
              <div className="bg-gray-300 h-56 rounded-lg mb-4"></div>
              <div className="h-6 bg-gray-300 rounded mb-2"></div>
              <div className="h-4 bg-gray-300 rounded"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {attractions.map((attraction, index) => (
            <motion.div
              key={attraction.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link to={`/attractions/${attraction.id}`}>
                <div className="glass-effect rounded-2xl overflow-hidden card-hover h-full">
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={attraction.image_url} 
                      alt={attraction.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-yellow-400 text-white px-3 py-1 rounded-full font-bold flex items-center gap-1">
                      <FaStar /> {attraction.rating}
                    </div>
                    {attraction.is_hot && (
                      <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                        HOT
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">{attraction.name}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{attraction.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <FaMapMarkerAlt /> {attraction.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaEye /> {attraction.visit_count}
                      </span>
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
