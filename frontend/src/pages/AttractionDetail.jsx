import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaStar, FaEye, FaArrowLeft } from 'react-icons/fa'
import { attractionsAPI } from '../api'

export default function AttractionDetail() {
  const { id } = useParams()
  const [attraction, setAttraction] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAttraction()
  }, [id])

  const fetchAttraction = async () => {
    try {
      const response = await attractionsAPI.getDetail(id)
      if (response.success) {
        setAttraction(response.data)
      }
    } catch (error) {
      console.error('Failed to fetch attraction:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="glass-effect rounded-2xl p-8 animate-pulse">
          <div className="bg-gray-300 h-96 rounded-lg mb-6"></div>
          <div className="h-8 bg-gray-300 rounded mb-4"></div>
          <div className="h-4 bg-gray-300 rounded mb-2"></div>
          <div className="h-4 bg-gray-300 rounded"></div>
        </div>
      </div>
    )
  }

  if (!attraction) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">景点不存在</h2>
        <Link to="/attractions" className="btn-primary">返回景点列表</Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Link to="/attractions" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
        <FaArrowLeft /> 返回列表
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-effect rounded-2xl overflow-hidden"
      >
        <div className="relative h-[500px] overflow-hidden">
          <img 
            src={attraction.image_url} 
            alt={attraction.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-8 left-8 text-white">
            <h1 className="text-5xl font-bold mb-4">{attraction.name}</h1>
            <div className="flex items-center gap-6 text-lg">
              <span className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <FaStar className="text-yellow-400" /> {attraction.rating}
              </span>
              <span className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <FaEye /> {attraction.visit_count} 访问
              </span>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">景点介绍</h2>
            <p className="text-gray-700 text-lg leading-relaxed">{attraction.description}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 p-6 bg-blue-50 rounded-xl">
            <div>
              <h3 className="font-bold text-gray-800 mb-2">位置</h3>
              <p className="text-gray-700 flex items-center gap-2">
                <FaMapMarkerAlt className="text-blue-600" /> {attraction.location}
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 mb-2">类别</h3>
              <span className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-lg">
                {attraction.category}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
