import { FaGithub, FaTwitter, FaWeibo, FaHeart } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="glass-effect mt-20 border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold gradient-text mb-4">衡水旅游攻略</h3>
            <p className="text-gray-600">
              探索衡水之美，发现更多精彩。分享你的旅行故事，留下美好回忆。
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">快速链接</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="/attractions" className="hover:text-blue-600 transition-colors">热门景点</a></li>
              <li><a href="/guides" className="hover:text-blue-600 transition-colors">旅游攻略</a></li>
              <li><a href="/create-guide" className="hover:text-blue-600 transition-colors">发布攻略</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">关注我们</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors text-2xl">
                <FaWeibo />
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-400 transition-colors text-2xl">
                <FaTwitter />
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-800 transition-colors text-2xl">
                <FaGithub />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-gray-600">
          <p className="flex items-center justify-center gap-2">
            Made with <FaHeart className="text-red-500 animate-pulse" /> for Hengshui Travel
          </p>
          <p className="mt-2 text-sm">© 2026 衡水旅游攻略. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
