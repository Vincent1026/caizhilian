import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, FileText, Calendar, Building2, Award, User, Filter, ChevronDown, X } from 'lucide-react';
import { newsData, eventData, companyData, expertData, achievementData } from '../data/mockData';

interface SearchResult {
  id: string;
  type: 'news' | 'event' | 'company' | 'expert' | 'achievement';
  title: string;
  description: string;
  date?: string;
  category?: string;
}

const SearchResults: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState<SearchResult[]>([]);
  const [filteredResults, setFilteredResults] = useState<SearchResult[]>([]);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const typeFilters = [
    { value: 'all', label: '全部', icon: Search },
    { value: 'news', label: '新闻', icon: FileText },
    { value: 'event', label: '活动', icon: Calendar },
    { value: 'company', label: '企业', icon: Building2 },
    { value: 'expert', label: '专家', icon: User },
    { value: 'achievement', label: '成果', icon: Award },
  ];

  useEffect(() => {
    if (query) {
      const allResults: SearchResult[] = [
        ...newsData.map(item => ({
          id: item.id,
          type: 'news' as const,
          title: item.title,
          description: item.content.substring(0, 150) + '...',
          date: item.date,
          category: item.category,
        })),
        ...eventData.map(item => ({
          id: item.id,
          type: 'event' as const,
          title: item.title,
          description: item.description,
          date: item.date,
          category: item.type,
        })),
        ...companyData.map(item => ({
          id: item.id,
          type: 'company' as const,
          title: item.name,
          description: item.description.substring(0, 150) + '...',
          category: item.field,
        })),
        ...expertData.map(item => ({
          id: item.id,
          type: 'expert' as const,
          title: item.name,
          description: item.description || item.specialties.join(', '),
          category: item.specialties[0],
        })),
        ...achievementData.map(item => ({
          id: item.id,
          type: 'achievement' as const,
          title: item.title,
          description: item.description.substring(0, 150) + '...',
          category: item.category,
        })),
      ];

      // 搜索过滤
      const filtered = allResults.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase()) ||
        (item.category && item.category.toLowerCase().includes(query.toLowerCase()))
      );

      setResults(filtered);
      setFilteredResults(filtered);
    }
  }, [query]);

  useEffect(() => {
    if (selectedType === 'all') {
      setFilteredResults(results);
    } else {
      setFilteredResults(results.filter(item => item.type === selectedType));
    }
  }, [selectedType, results]);

  const getTypeIcon = (type: string) => {
    const filter = typeFilters.find(f => f.value === type);
    return filter ? filter.icon : FileText;
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      news: 'bg-blue-100 text-blue-600',
      event: 'bg-green-100 text-green-600',
      company: 'bg-purple-100 text-purple-600',
      expert: 'bg-orange-100 text-orange-600',
      achievement: 'bg-pink-100 text-pink-600',
    };
    return colors[type] || 'bg-gray-100 text-gray-600';
  };

  const getTypePath = (type: string, id: string) => {
    const paths: Record<string, string> = {
      news: `/news/${id}`,
      event: `/events/${id}`,
      company: `/think-tank/companies/${id}`,
      expert: `/think-tank/experts/${id}`,
      achievement: `/think-tank/achievements/${id}`,
    };
    return paths[type] || '/';
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 搜索标题 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            <Search className="inline-block w-8 h-8 mr-3 text-blue-600" />
            搜索结果
          </h1>
          <p className="text-gray-600">
            关键词 "<span className="font-semibold text-blue-600">{query}</span>" 共找到 {filteredResults.length} 个结果
          </p>
        </div>

        {/* 筛选器 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center space-x-2 px-4 py-2 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
            >
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">筛选</span>
              <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
            </button>
            {selectedType !== 'all' && (
              <button
                onClick={() => setSelectedType('all')}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <X className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-700">清除筛选</span>
              </button>
            )}
          </div>

          {isFilterOpen && (
            <div className="flex flex-wrap gap-2 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              {typeFilters.map((filter) => {
                const Icon = filter.icon;
                return (
                  <button
                    key={filter.value}
                    onClick={() => setSelectedType(filter.value)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                      selectedType === filter.value
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{filter.label}</span>
                    {filter.value !== 'all' && (
                      <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${
                        selectedType === filter.value ? 'bg-blue-500' : 'bg-gray-300'
                      }`}>
                        {results.filter(r => r.type === filter.value).length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 搜索结果列表 */}
        <div className="space-y-4">
          {filteredResults.length > 0 ? (
            filteredResults.map((result) => {
              const Icon = getTypeIcon(result.type);
              return (
                <Link
                  key={`${result.type}-${result.id}`}
                  to={getTypePath(result.type, result.id)}
                  className="block bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg ${getTypeColor(result.type)} flex-shrink-0`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                          {result.title}
                        </h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getTypeColor(result.type)}`}>
                          {typeFilters.find(f => f.value === result.type)?.label}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-2 line-clamp-2">{result.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        {result.date && (
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{result.date}</span>
                          </span>
                        )}
                        {result.category && (
                          <span className="flex items-center space-x-1">
                            <Filter className="w-4 h-4" />
                            <span>{result.category}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })
          ) : (
            <div className="text-center py-16">
              <Search className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">未找到相关结果</h3>
              <p className="text-gray-500">尝试使用不同的关键词或筛选条件</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
