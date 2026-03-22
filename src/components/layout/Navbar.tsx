import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, Menu, X, User, LogIn, Crown, LogOut, Bell, BarChart3, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { menuItems } from '@/data/mockData'
import SearchBar from '@/components/SearchBar'
import { useAuth } from '@/contexts/AuthContext'

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const location = useLocation()
  const { user, isAuthenticated, logout, unreadCount } = useAuth()

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="fixed top-4 left-4 right-4 z-50">
      <div className="glass rounded-lg px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">材</span>
            </div>
            <span className="text-xl font-semibold text-gray-900">材智链</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              item.children ? (
                <DropdownMenu key={item.path}>
                  <DropdownMenuTrigger asChild>
                    <button className={`text-sm font-medium transition-colors ${
                      isActive(item.path) || location.pathname.startsWith(item.path)
                        ? 'text-blue-600'
                        : 'text-gray-700 hover:text-blue-600'
                    }`}>
                      {item.label}
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {item.children.map((child) => (
                      <DropdownMenuItem key={child.path} asChild>
                        <Link
                          to={child.path}
                          className={`w-full ${isActive(child.path) ? 'text-blue-600' : ''}`}
                        >
                          {child.label}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? 'text-blue-600'
                      : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  {item.label}
                </Link>
              )
            ))}
            
            {/* 数据看板入口 */}
            <Link
              to="/dashboard"
              className={`text-sm font-medium transition-colors flex items-center gap-1 ${
                isActive('/dashboard')
                  ? 'text-blue-600'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              数据看板
            </Link>
          </div>

          {/* Search and User Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <SearchBar />
            
            {isAuthenticated ? (
              <>
                {/* 通知按钮 */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative">
                      <Bell className="w-5 h-5" />
                      {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                          {unreadCount > 9 ? '9+' : unreadCount}
                        </span>
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-80">
                    <div className="p-2">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">消息通知</span>
                        {unreadCount > 0 && (
                          <Badge variant="secondary">{unreadCount}条未读</Badge>
                        )}
                      </div>
                      <div className="text-sm text-gray-500 py-4 text-center">
                        {unreadCount > 0 ? `您有${unreadCount}条未读消息` : '暂无新消息'}
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/user-center" className="w-full text-center text-blue-600">
                        查看全部消息
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* 用户菜单 */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative">
                      <User className="w-5 h-5" />
                      {user?.role === 'admin' && (
                        <Crown className="absolute -top-1 -right-1 w-3 h-3 text-yellow-500" />
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <div className="px-2 py-1.5">
                      <p className="font-medium">{user?.name}</p>
                      <p className="text-xs text-gray-500">{user?.email}</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/user-center" className="flex items-center space-x-2">
                        <User className="w-4 h-4" />
                        <span>个人中心</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/membership" className="flex items-center space-x-2">
                        <Crown className="w-4 h-4" />
                        <span>会员中心</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/dashboard" className="flex items-center space-x-2">
                        <BarChart3 className="w-4 h-4" />
                        <span>数据看板</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout} className="flex items-center space-x-2 text-red-600">
                      <LogOut className="w-4 h-4" />
                      <span>退出登录</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost">
                    <LogIn className="w-4 h-4 mr-2" />
                    登录
                  </Button>
                </Link>
                <Link to="/register">
                  <Button className="bg-blue-600 hover:bg-blue-700">注册</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <SearchBar />
            {isAuthenticated && (
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </Button>
            )}
            <Button variant="ghost" size="icon">
              <User className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-gray-200">
            <div className="space-y-2">
              {menuItems.map((item) => (
                item.children ? (
                  <div key={item.path} className="space-y-1">
                    <div className="text-sm font-medium text-gray-900 px-3 py-2">
                      {item.label}
                    </div>
                    <div className="pl-6 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`block text-sm py-2 px-3 rounded-md transition-colors ${
                            isActive(child.path)
                              ? 'text-blue-600 bg-blue-50'
                              : 'text-gray-700 hover:text-blue-600'
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block text-sm font-medium py-2 px-3 rounded-md transition-colors ${
                      isActive(item.path)
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              ))}
              
              {/* 移动端数据看板入口 */}
              <Link
                to="/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block text-sm font-medium py-2 px-3 rounded-md transition-colors flex items-center gap-2 ${
                  isActive('/dashboard')
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                数据看板
              </Link>
              
              {isAuthenticated ? (
                <>
                  <div className="border-t my-2 pt-2">
                    <Link
                      to="/user-center"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-sm font-medium py-2 px-3 rounded-md transition-colors"
                    >
                      个人中心
                    </Link>
                    <Link
                      to="/membership"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-sm font-medium py-2 px-3 rounded-md transition-colors"
                    >
                      会员中心
                    </Link>
                    <button
                      onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                      className="block w-full text-left text-sm font-medium py-2 px-3 rounded-md transition-colors text-red-600"
                    >
                      退出登录
                    </button>
                  </div>
                </>
              ) : (
                <div className="border-t my-2 pt-2 flex gap-2">
                  <Link to="/login" className="flex-1">
                    <Button variant="outline" className="w-full">登录</Button>
                  </Link>
                  <Link to="/register" className="flex-1">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">注册</Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}