import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Eye,
  BarChart3,
  Calendar,
  Filter,
  Download
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const AdminAnalytics = () => {
  const { t } = useTranslation()
  const [timeRange, setTimeRange] = useState('30d')
  const [analytics, setAnalytics] = useState({
    overview: {
      totalRevenue: 15420.50,
      totalOrders: 342,
      totalCustomers: 1289,
      conversionRate: 3.2
    },
    trends: {
      revenue: { current: 15420.50, previous: 13850.00, change: 11.3 },
      orders: { current: 342, previous: 298, change: 14.8 },
      customers: { current: 1289, previous: 1150, change: 12.1 },
      conversion: { current: 3.2, previous: 2.8, change: 14.3 }
    },
    topProducts: [
      { name: 'Classic Red Rose Bouquet', sales: 45, revenue: 2025.00, growth: 15.2 },
      { name: 'Premium Red Roses (24 pieces)', sales: 32, revenue: 2720.00, growth: 8.7 },
      { name: 'Pure White Rose Bouquet', sales: 28, revenue: 1176.00, growth: 12.1 },
      { name: 'Romantic Pink Rose Arrangement', sales: 25, revenue: 950.00, growth: 18.5 },
      { name: 'Designer Mixed Bouquet', sales: 22, revenue: 1496.00, growth: 6.3 }
    ],
    topCategories: [
      { name: 'Red Roses', sales: 77, revenue: 4745.00, percentage: 30.8 },
      { name: 'White Roses', sales: 28, revenue: 1176.00, percentage: 7.6 },
      { name: 'Pink Roses', sales: 25, revenue: 950.00, percentage: 6.2 },
      { name: 'Mixed Bouquets', sales: 22, revenue: 1496.00, percentage: 9.7 },
      { name: 'Tulips', sales: 18, revenue: 576.00, percentage: 3.7 }
    ],
    customerSegments: [
      { segment: 'New Customers', count: 45, percentage: 13.2 },
      { segment: 'Returning Customers', count: 180, percentage: 52.6 },
      { segment: 'Loyal Customers', count: 117, percentage: 34.2 }
    ]
  })

  useEffect(() => {
    // In real app, this would fetch analytics data based on timeRange
    console.log('Fetching analytics for time range:', timeRange)
  }, [timeRange])

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const formatNumber = (number) => {
    return new Intl.NumberFormat('en-US').format(number)
  }

  const getTrendIcon = (change) => {
    if (change > 0) {
      return <TrendingUp className="h-4 w-4 text-green-600" />
    } else if (change < 0) {
      return <TrendingDown className="h-4 w-4 text-red-600" />
    }
    return null
  }

  const getTrendColor = (change) => {
    if (change > 0) return 'text-green-600'
    if (change < 0) return 'text-red-600'
    return 'text-gray-600'
  }

  return (
    <div className="container-custom section-padding">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="heading-2 mb-2">Analytics Dashboard</h1>
          <p className="text-gray-600">Track your store performance, sales trends, and customer insights.</p>
        </div>
        <div className="flex space-x-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(analytics.overview.totalRevenue)}</div>
            <div className="flex items-center text-xs text-green-600">
              {getTrendIcon(analytics.trends.revenue.change)}
              <span className="ml-1">+{analytics.trends.revenue.change}% from last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(analytics.overview.totalOrders)}</div>
            <div className="flex items-center text-xs text-blue-600">
              {getTrendIcon(analytics.trends.orders.change)}
              <span className="ml-1">+{analytics.trends.orders.change}% from last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(analytics.overview.totalCustomers)}</div>
            <div className="flex items-center text-xs text-purple-600">
              {getTrendIcon(analytics.trends.customers.change)}
              <span className="ml-1">+{analytics.trends.customers.change}% from last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <Eye className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.overview.conversionRate}%</div>
            <div className="flex items-center text-xs text-orange-600">
              {getTrendIcon(analytics.trends.conversion.change)}
              <span className="ml-1">+{analytics.trends.conversion.change}% from last period</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analytics.topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-primary">{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">{product.name}</p>
                      <p className="text-xs text-gray-500">{product.sales} sold</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-sm">{formatCurrency(product.revenue)}</p>
                    <p className="text-xs text-green-600">+{product.growth}%</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Categories */}
        <Card>
          <CardHeader>
            <CardTitle>Top Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analytics.topCategories.map((category, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{category.name}</span>
                    <span className="text-sm text-gray-500">{formatCurrency(category.revenue)}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full" 
                      style={{ width: `${category.percentage}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{category.sales} sales</span>
                    <span>{category.percentage}% of total</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Customer Segments */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Customer Segments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {analytics.customerSegments.map((segment, index) => (
              <div key={index} className="text-center p-6 border rounded-lg">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{segment.segment}</h3>
                <p className="text-3xl font-bold text-primary mb-2">{segment.count}</p>
                <p className="text-sm text-gray-500">{segment.percentage}% of total customers</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Revenue chart will be displayed here</p>
                <p className="text-sm text-gray-400">Integration with chart library needed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Order trends chart will be displayed here</p>
                <p className="text-sm text-gray-400">Integration with chart library needed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default AdminAnalytics
