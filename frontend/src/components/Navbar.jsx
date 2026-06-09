import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { FaMapMarkedAlt, FaBook, FaPenNib, FaUser, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="glass-effect sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="text-3xl text-blue-600"
            >
              🏛️
            </motion.div>
            <span className="text-2xl font-bold gradient-text">衡水旅游</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink to="/" icon={<FaMapMarkedAlt />}>首页</NavLink>
            <NavLink to="/attractions" icon={<FaMapMarkedAlt />}>热门景点</NavLink>
            <NavLink to="/guides" icon={<FaBook />}>旅游攻略</NavLink>
            <NavLink to="/create-guide" icon={<FaPenNib />}>发布攻略</NavLink>
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 px-4 py-2 bg-blue-50 rounded-lg">
                  <FaUser className="text-blue-600" />
                  <span className="text-gray-700 font-medium">{user?.nickname || user?.username}</span>
                </div>
                <button
                  onClick={logout}
                  className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                >
                  <FaSignOutAlt />
                  <span>退出</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="btn-secondary">登录</Link>
                <Link to="/register" className="btn-primary">注册</Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden py-4 space-y-3"
            >
              <MobileNavLink to="/" icon={<FaMapMarkedAlt />}>首页</MobileNavLink>
              <MobileNavLink to="/attractions" icon={<FaMapMarkedAlt />}>热门景点</MobileNavLink>
              <MobileNavLink to="/guides" icon={<FaBook />}>旅游攻略</MobileNavLink>
              <MobileNavLink to="/create-guide" icon={<FaPenNib />}>发布攻略</MobileNavLink>
              
              {isAuthenticated ? (
                <>
                  <div className="px-4 py-2 bg-blue-50 rounded-lg">
                    <span className="text-gray-700">{user?.nickname || user?.username}</span>
                  </div>
                  <button onClick={logout} className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg">
                    退出登录
                  </button>
                </>
              ) : (
                <div className="flex gap-2">
                  <Link to="/login" className="flex-1 text-center btn-secondary">登录</Link>
                  <Link to="/register" className="flex-1 text-center btn-primary">注册</Link>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}

function NavLink({ to, icon, children }) {
  return (
    <Link 
      to={to}
      className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 font-medium transition-colors group"
    >
      <span className="group-hover:scale-110 transition-transform">{icon}</span>
      <span>{children}</span>
    </Link>
  )
}

function MobileNavLink({ to, icon, children }) {
  return (
    <Link 
      to={to}
      className="flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg transition-all"
    >
      {icon}
      <span>{children}</span>
    </Link>
  )
}
