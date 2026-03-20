import React from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">材</span>
              </div>
              <span className="text-xl font-semibold">材智链</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              一站式新材料推广服务平台，连接产业链上下游，推动新材料产业创新发展。
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">快速链接</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors">
                  关于我们
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-gray-400 hover:text-white transition-colors">
                  行业资讯
                </Link>
              </li>
              <li>
                <Link to="/think-tank" className="text-gray-400 hover:text-white transition-colors">
                  智库服务
                </Link>
              </li>
              <li>
                <Link to="/requirements" className="text-gray-400 hover:text-white transition-colors">
                  需求对接
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">服务项目</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/think-tank/reports" className="text-gray-400 hover:text-white transition-colors">
                  行业报告
                </Link>
              </li>
              <li>
                <Link to="/think-tank/companies" className="text-gray-400 hover:text-white transition-colors">
                  企业库
                </Link>
              </li>
              <li>
                <Link to="/think-tank/achievements" className="text-gray-400 hover:text-white transition-colors">
                  成果库
                </Link>
              </li>
              <li>
                <Link to="/think-tank/experts" className="text-gray-400 hover:text-white transition-colors">
                  专家库
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">联系我们</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span className="text-sm">北京市海淀区中关村科技园区</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">400-888-8888</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">contact@caizhilian.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
          <p>&copy; 2024 材智链. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  )
}
