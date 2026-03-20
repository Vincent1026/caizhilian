import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Building, MapPin, Calendar, Award } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockCompanies } from '@/data/mockData'

export default function ThinkTankCompanies() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedIndustry, setSelectedIndustry] = useState('全部')

  const industries = ['全部', ...Array.from(new Set(mockCompanies.map(c => c.industry)))]

  const filteredCompanies = mockCompanies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         company.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesIndustry = selectedIndustry === '全部' || company.industry === selectedIndustry
    return matchesSearch && matchesIndustry
  })

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            企业库
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            汇聚新材料行业优秀企业信息
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="搜索企业..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-3 bg-white border-gray-200 focus:border-blue-500 text-lg"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {industries.map((industry) => (
              <Button
                key={industry}
                variant={selectedIndustry === industry ? "default" : "outline"}
                onClick={() => setSelectedIndustry(industry)}
                className={selectedIndustry === industry ? "bg-blue-600 hover:bg-blue-700" : ""}
              >
                {industry}
              </Button>
            ))}
          </div>
        </div>

        {/* Companies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map((company) => (
            <Link key={company.id} to={`/think-tank/companies/${company.id}`}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-gray-200">
              <CardHeader>
                <div className="flex items-start justify-between mb-3">
                  <Building className="w-8 h-8 text-blue-600" />
                  <Badge variant="outline" className="text-xs">
                    {company.scale}
                  </Badge>
                </div>
                <CardTitle className="text-lg mb-2">{company.name}</CardTitle>
                <CardDescription className="text-sm mb-3">
                  {company.industry}
                </CardDescription>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {company.description}
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
                    {company.location}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
                    成立时间: {company.established}
                  </div>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {company.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
