import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaStar, FaEye, FaArrowRight } from 'react-icons/fa'
import { attractionsAPI, guidesAPI } from '../api'

export default function Home() {
  const [hotAttractions, setHotAttractions] = useState([])
  const [latestGuides, setLatestGuides] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [attractionsRes, guidesRes] = await Promise.all([
        attractionsAPI.getList({ hot: true, limit: 6 }),
        guidesAPI.getList({ limit: 3 })
      ])
      
      if (attractionsRes.success) {
        setHotAttractions(attractionsRes.data)
      }
      if (guidesRes.success) {
        setLatestGuides(guidesRes.data)
      }
    } catch (error) {
      console.error('Failed to fetch data:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 parallax-bg"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600)',
            filter: 'brightness(0.7)'
          }}
        />
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            探索魅力衡水
          </motion.h1>
          <motion.p 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8"
          >
            发现京津冀最美湿地，体验非遗文化魅力
          </motion.p>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link to="/attractions" className="btn-primary text-lg px-8 py-4">
              开始探索 <FaArrowRight className="inline ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Hot Attractions Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold gradient-text mb-4">热门景点</h2>
          <p className="text-gray-600 text-lg">探索衡水最受欢迎的旅游目的地</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glass-effect rounded-2xl p-6 animate-pulse">
                <div className="bg-gray-300 h-48 rounded-lg mb-4"></div>
                <div className="h-6 bg-gray-300 rounded mb-2"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hotAttractions.map((attraction, index) => (
              <motion.div
                key={attraction.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={`/attractions/${attraction.id}`}>
                  <div className="glass-effect rounded-2xl overflow-hidden card-hover">
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={attraction.image_url} 
                        alt={attraction.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <div className="absolute top-4 right-4 bg-yellow-400 text-white px-3 py-1 rounded-full font-bold flex items-center gap-1">
                        <FaStar /> {attraction.rating}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 text-gray-800">{attraction.name}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">{attraction.description}</p>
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

        <div className="text-center mt-12">
          <Link to="/attractions" className="btn-secondary">
            查看更多景点 <FaArrowRight className="inline ml-2" />
          </Link>
        </div>
      </section>

      {/* Latest Guides Section */}
      <section className="bg-gradient-to-r from-blue-50 to-cyan-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold gradient-text mb-4">最新攻略</h2>
            <p className="text-gray-600 text-lg">分享旅行经验，发现更多精彩</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestGuides.map((guide, index) => (
              <motion.div
                key={guide.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={`/guides/${guide.id}`}>
                  <div className="glass-effect rounded-2xl p-6 card-hover">
                    {guide.cover_image && (
                      <img 
                        src={guide.cover_image} 
                        alt={guide.title}
                        className="w-full h-40 object-cover rounded-lg mb-4"
                      />
                    )}
                    <h3 className="text-lg font-bold mb-2 text-gray-800 line-clamp-2">{guide.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{guide.content}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span className="font-medium">{guide.nickname}</span>
                      <span>{new Date(guide.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/guides" className="btn-primary">
              查看所有攻略 <FaArrowRight className="inline ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
