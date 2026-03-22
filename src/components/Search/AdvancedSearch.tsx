import React, { useState, useEffect, useRef } from 'react'
import { Search, X, Filter, ChevronDown, Clock, TrendingUp } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

interface SearchSuggestion {
  text: string
  type: 'history' | 'hot' | 'suggest'
}

interface AdvancedSearchProps {
  onSearch?: (query: string, filters: SearchFilters) => void
  placeholder?: string
}

interface SearchFilters {
  category: string
  dateRange: string
  sortBy: string
}

export default function AdvancedSearch({ onSearch, placeholder = '搜索资讯、企业、成果、专家...' }: AdvancedSearchProps) {
  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState<SearchFilters>({
    category: 'all',
    dateRange: 'all',
    sortBy: 'relevance'
  })
  const [searchHistory, setSearchHistory] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const hotSearches = [
    '石墨烯', '锂电池', '碳纳米管', '半导体材料', '新材料产业报告'
  ]

  useEffect(() => {
    const history = localStorage.getItem('searchHistory')
    if (history) {
      setSearchHistory(JSON.parse(history))
    }
  }, [])

  const suggestions: SearchSuggestion[] = [
    ...searchHistory.slice(0, 3).map(text => ({ text, type: 'history' as const })),
    ...hotSearches.filter(h => !searchHistory.includes(h)).slice(0, 5).map(text => ({ text, type: 'hot' as const })),
  ]

  const handleSearch = (searchQuery: string = query) => {
    if (!searchQuery.trim()) return

    // 保存搜索历史
    const newHistory = [searchQuery, ...searchHistory.filter(h => h !== searchQuery)].slice(0, 10)
    setSearchHistory(newHistory)
    localStorage.setItem('searchHistory', JSON.stringify(newHistory))

    // 跳转到搜索结果页
    navigate(`/search?q=${encodeURIComponent(searchQuery)}&category=${filters.category}&dateRange=${filters.dateRange}&sortBy=${filters.sortBy}`)
    
    setShowSuggestions(false)
    onSearch?.(searchQuery, filters)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const clearHistory = () => {
    setSearchHistory([])
    localStorage.removeItem('searchHistory')
  }

  const categories = [
    { value: 'all', label: '全部分类' },
    { value: 'news', label: '行业资讯' },
    { value: 'report', label: '行业报告' },
    { value: 'company', label: '企业库' },
    { value: 'achievement', label: '成果库' },
    { value: 'expert', label: '专家库' },
    { value: 'event', label: '会议活动' },
  ]

  const dateRanges = [
    { value: 'all', label: '全部时间' },
    { value: 'today', label: '今天' },
    { value: 'week', label: '最近一周' },
    { value: 'month', label: '最近一月' },
    { value: 'year', label: '最近一年' },
  ]

  const sortOptions = [
    { value: 'relevance', label: '相关度' },
    { value: 'date', label: '最新发布' },
    { value: 'popular', label: '最多浏览' },
  ]

  return (
    <div className="relative w-full max-w-2xl">
      {/* 搜索框 */}
      <div className="relative">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              className="pl-10 pr-10 h-12 text-base"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="h-12 px-4"
          >
            <Filter className="w-5 h-5 mr-2" />
            筛选
          </Button>
          <Button
            onClick={() => handleSearch()}
            className="h-12 px-6 bg-blue-600 hover:bg-blue-700"
          >
            搜索
          </Button>
        </div>
      </div>

      {/* 筛选面板 */}
      {showFilters && (
        <Card className="absolute top-full left-0 right-0 mt-2 z-20">
          <CardContent className="p-4">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">分类</label>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                >
                  {categories.map(c => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">时间范围</label>
                <select
                  value={filters.dateRange}
                  onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                >
                  {dateRanges.map(d => (
                    <option key={d.value} value={d.value}>{d.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">排序方式</label>
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                >
                  {sortOptions.map(s => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 搜索建议 */}
      {showSuggestions && (
        <Card className="absolute top-full left-0 right-0 mt-2 z-10">
          <CardContent className="p-4">
            {/* 搜索历史 */}
            {searchHistory.length > 0 && (
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-500 flex items-center gap-1">
                    <Clock className="w-4 h-4" /> 搜索历史
                  </span>
                  <button onClick={clearHistory} className="text-xs text-gray-400 hover:text-gray-600">
                    清空
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {searchHistory.slice(0, 5).map((text, i) => (
                    <Badge
                      key={i}
                      variant="secondary"
                      className="cursor-pointer hover:bg-gray-200"
                      onClick={() => handleSearch(text)}
                    >
                      {text}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* 热门搜索 */}
            <div>
              <span className="text-sm font-medium text-gray-500 flex items-center gap-1 mb-2">
                <TrendingUp className="w-4 h-4" /> 热门搜索
              </span>
              <div className="flex flex-wrap gap-2">
                {hotSearches.map((text, i) => (
                  <Badge
                    key={i}
                    className="cursor-pointer bg-blue-100 text-blue-700 hover:bg-blue-200"
                    onClick={() => handleSearch(text)}
                  >
                    {text}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}