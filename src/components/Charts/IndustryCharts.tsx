import React from 'react'
import ReactECharts from 'echarts-for-react'

interface IndustryTrendChartProps {
  data?: { month: string; value: number }[]
}

export function IndustryTrendChart({ data }: IndustryTrendChartProps) {
  const defaultData = [
    { month: '1月', value: 120 },
    { month: '2月', value: 150 },
    { month: '3月', value: 180 },
    { month: '4月', value: 220 },
    { month: '5月', value: 280 },
    { month: '6月', value: 320 },
    { month: '7月', value: 380 },
    { month: '8月', value: 420 },
    { month: '9月', value: 480 },
    { month: '10月', value: 520 },
    { month: '11月', value: 580 },
    { month: '12月', value: 650 },
  ]

  const chartData = data || defaultData

  const option = {
    title: {
      text: '行业发展趋势',
      left: 'center',
      textStyle: { fontSize: 16, fontWeight: 'bold' }
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: chartData.map(d => d.month),
      axisLabel: { color: '#666' }
    },
    yAxis: {
      type: 'value',
      name: '企业数量',
      axisLabel: { color: '#666' }
    },
    series: [{
      name: '新增企业',
      type: 'line',
      smooth: true,
      data: chartData.map(d => d.value),
      itemStyle: { color: '#3B82F6' },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(59, 130, 246, 0.3)' },
            { offset: 1, color: 'rgba(59, 130, 246, 0.05)' }
          ]
        }
      }
    }]
  }

  return <ReactECharts option={option} style={{ height: 300 }} />
}

interface CategoryPieChartProps {
  data?: { name: string; value: number }[]
}

export function CategoryPieChart({ data }: CategoryPieChartProps) {
  const defaultData = [
    { name: '石墨烯', value: 35 },
    { name: '碳纳米管', value: 25 },
    { name: '锂电池材料', value: 20 },
    { name: '半导体材料', value: 12 },
    { name: '其他', value: 8 },
  ]

  const chartData = data || defaultData

  const option = {
    title: {
      text: '材料类型分布',
      left: 'center',
      textStyle: { fontSize: 16, fontWeight: 'bold' }
    },
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left',
      top: 'middle'
    },
    series: [{
      name: '材料类型',
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['60%', '50%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 10,
        borderColor: '#fff',
        borderWidth: 2
      },
      label: {
        show: false,
        position: 'center'
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 20,
          fontWeight: 'bold'
        }
      },
      labelLine: { show: false },
      data: chartData,
      color: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']
    }]
  }

  return <ReactECharts option={option} style={{ height: 300 }} />
}

interface BarChartProps {
  title?: string
  data?: { name: string; value: number }[]
  horizontal?: boolean
}

export function BarChart({ title = '数据统计', data, horizontal = false }: BarChartProps) {
  const defaultData = [
    { name: '北京', value: 120 },
    { name: '上海', value: 98 },
    { name: '深圳', value: 86 },
    { name: '杭州', value: 75 },
    { name: '苏州', value: 62 },
    { name: '广州', value: 58 },
  ]

  const chartData = data || defaultData

  const option = {
    title: {
      text: title,
      left: 'center',
      textStyle: { fontSize: 16, fontWeight: 'bold' }
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: horizontal ? 'value' : 'category',
      data: horizontal ? undefined : chartData.map(d => d.name),
      axisLabel: { color: '#666' }
    },
    yAxis: {
      type: horizontal ? 'category' : 'value',
      data: horizontal ? chartData.map(d => d.name) : undefined,
      axisLabel: { color: '#666' }
    },
    series: [{
      type: 'bar',
      data: chartData.map(d => d.value),
      itemStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: '#3B82F6' },
            { offset: 1, color: '#93C5FD' }
          ]
        },
        borderRadius: [4, 4, 0, 0]
      }
    }]
  }

  return <ReactECharts option={option} style={{ height: 300 }} />
}

interface RadarChartProps {
  data?: { name: string; value: number[] }[]
}

export function RadarChart({ data }: RadarChartProps) {
  const defaultData = [
    { name: '企业A', value: [80, 90, 75, 85, 70] },
    { name: '企业B', value: [70, 85, 90, 75, 80] },
  ]

  const chartData = data || defaultData

  const option = {
    title: {
      text: '企业能力雷达图',
      left: 'center',
      textStyle: { fontSize: 16, fontWeight: 'bold' }
    },
    tooltip: {},
    legend: {
      data: chartData.map(d => d.name),
      bottom: 0
    },
    radar: {
      indicator: [
        { name: '研发能力', max: 100 },
        { name: '生产规模', max: 100 },
        { name: '市场份额', max: 100 },
        { name: '技术创新', max: 100 },
        { name: '人才储备', max: 100 },
      ],
      center: ['50%', '55%'],
      radius: '60%'
    },
    series: [{
      type: 'radar',
      data: chartData.map((d, i) => ({
        name: d.name,
        value: d.value,
        itemStyle: { color: i === 0 ? '#3B82F6' : '#10B981' },
        areaStyle: { opacity: 0.2 }
      }))
    }]
  }

  return <ReactECharts option={option} style={{ height: 350 }} />
}