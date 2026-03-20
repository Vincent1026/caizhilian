import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface SearchBarProps {
  className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ className = '' }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const navigate = useNavigate();

  // 模拟搜索建议
  const mockSuggestions = [
    '新材料技术',
    '人工智能',
    '新能源',
    '生物技术',
    '先进制造',
    '纳米材料',
    '复合材料',
    '绿色能源',
  ];

  useEffect(() => {
    if (searchTerm.trim()) {
      const filtered = mockSuggestions.filter(s =>
        s.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchTerm]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
      setSearchTerm('');
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    navigate(`/search?q=${encodeURIComponent(suggestion)}`);
    setSearchTerm('');
    setSuggestions([]);
  };

  return (
    <div className={`relative ${className}`}>
      <form onSubmit={handleSearch} className="relative">
        <div className={`flex items-center bg-white rounded-full border-2 transition-all duration-300 ${
          isExpanded || searchTerm ? 'border-blue-500 shadow-lg' : 'border-gray-200 hover:border-gray-300'
        }`}>
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <Search className={`w-5 h-5 text-gray-500 ${isExpanded ? 'text-blue-500' : ''}`} />
          </button>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="搜索..."
            className={`flex-1 bg-transparent outline-none text-sm transition-all duration-300 ${
              isExpanded || searchTerm ? 'w-64 px-2' : 'w-0 px-0'
            }`}
            onFocus={() => setIsExpanded(true)}
            onBlur={() => {
              if (!searchTerm) {
                setTimeout(() => setIsExpanded(false), 200);
              }
            }}
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setSuggestions([]);
              }}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </div>
      </form>

      {/* 搜索建议下拉框 */}
      {suggestions.length > 0 && (
        <div className="absolute top-full left-0 mt-2 w-full bg-white rounded-lg shadow-xl border border-gray-100 z-50 overflow-hidden">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors flex items-center justify-between group"
            >
              <span className="text-gray-700 group-hover:text-blue-600">{suggestion}</span>
              <Search className="w-4 h-4 text-gray-300 group-hover:text-blue-400" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
