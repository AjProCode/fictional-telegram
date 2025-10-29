import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { motion } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import {
  TrendingUp, TrendingDown, Calendar, ShoppingBag, DollarSign,
  Target, Award, Users, Star, Zap, Eye, Clock, MapPin,
  Package, Heart, Share2, MessageCircle, Filter, Download,
  RefreshCw, BarChart3, PieChart as PieIcon, Activity,
  ArrowUpRight, ArrowDownRight, Minus, ChevronRight
} from 'lucide-react';
import { User as UserType, Order, PointsActivity } from '../App';

interface AnalyticsDashboardProps {
  user: UserType;
  orders: Order[];
  pointsActivity: PointsActivity[];
  onNavigate: (screen: string) => void;
}

// Sample analytics data
const monthlySpending = [
  { month: 'Jan', amount: 2400, orders: 12, points: 480 },
  { month: 'Feb', amount: 1800, orders: 8, points: 360 },
  { month: 'Mar', amount: 3200, orders: 16, points: 640 },
  { month: 'Apr', amount: 2900, orders: 14, points: 580 },
  { month: 'May', amount: 3800, orders: 19, points: 760 },
  { month: 'Jun', amount: 4200, orders: 21, points: 840 }
];

const categoryBreakdown = [
  { name: 'Spices & Condiments', value: 35, amount: 2100, color: '#ff9500' },
  { name: 'Handloom & Textiles', value: 28, amount: 1680, color: '#30d158' },
  { name: 'Pottery & Crafts', value: 20, amount: 1200, color: '#007aff' },
  { name: 'Organic Products', value: 12, amount: 720, color: '#bf5af2' },
  { name: 'Others', value: 5, amount: 300, color: '#ff3b30' }
];

const pointsBreakdown = [
  { source: 'Orders', points: 2450, percentage: 45, color: '#007aff' },
  { source: 'Bills', points: 1680, percentage: 31, color: '#30d158' },
  { source: 'Achievements', points: 800, percentage: 15, color: '#ff9500' },
  { source: 'Streaks', points: 320, percentage: 6, color: '#bf5af2' },
  { source: 'Referrals', points: 150, percentage: 3, color: '#ff3b30' }
];

const vendorRankings = [
  { name: 'Maharaja Spice House', orders: 15, amount: 2250, rating: 4.8, favorite: true },
  { name: 'Bunkar Collective', orders: 8, amount: 1890, rating: 4.6, favorite: true },
  { name: 'Khurja Ceramics Co.', orders: 6, amount: 980, rating: 4.7, favorite: false },
  { name: 'Organic Valley', orders: 4, amount: 560, rating: 4.5, favorite: false },
  { name: 'Heritage Crafts', orders: 3, amount: 420, rating: 4.4, favorite: false }
];

const weeklyActivity = [
  { day: 'Mon', orders: 2, points: 120, time: 45 },
  { day: 'Tue', orders: 1, points: 80, time: 20 },
  { day: 'Wed', orders: 3, points: 180, time: 60 },
  { day: 'Thu', orders: 0, points: 25, time: 5 },
  { day: 'Fri', orders: 2, points: 150, time: 40 },
  { day: 'Sat', orders: 4, points: 240, time: 80 },
  { day: 'Sun', orders: 1, points: 90, time: 25 }
];

const sustainabilityMetrics = [
  { metric: 'Made in India Products', value: 85, target: 90, trend: '+5%' },
  { metric: 'Organic Purchases', value: 40, target: 50, trend: '+12%' },
  { metric: 'Local Vendors Supported', value: 8, target: 10, trend: '+2' },
  { metric: 'Carbon Footprint Reduction', value: 75, target: 80, trend: '+8%' },
  { metric: 'Sustainable Packaging', value: 60, target: 70, trend: '+15%' }
];

export function AnalyticsDashboard({ user, orders, pointsActivity, onNavigate }: AnalyticsDashboardProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('6months');
  const [selectedTab, setSelectedTab] = useState<'overview' | 'spending' | 'points' | 'sustainability'>('overview');

  // Calculate key metrics
  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;
  const averageOrderValue = totalOrders > 0 ? totalSpent / totalOrders : 0;
  const totalPointsEarned = pointsActivity
    .filter(activity => activity.type === 'earned')
    .reduce((sum, activity) => sum + activity.amount, 0);

  // Calculate trends (mock data for demo)
  const spendingTrend = 12.5; // +12.5%
  const ordersTrend = -2.3; // -2.3%
  const pointsTrend = 18.7; // +18.7%

  const getTrendIcon = (trend: number) => {
    if (trend > 0) return <TrendingUp className="w-4 h-4 text-apple-green" />;
    if (trend < 0) return <TrendingDown className="w-4 h-4 text-apple-red" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };

  const getTrendColor = (trend: number) => {
    if (trend > 0) return 'text-apple-green';
    if (trend < 0) return 'text-apple-red';
    return 'text-muted-foreground';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b"
      >
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">Analytics Dashboard</h1>
            <div className="flex items-center space-x-2">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1month">1 Month</SelectItem>
                  <SelectItem value="3months">3 Months</SelectItem>
                  <SelectItem value="6months">6 Months</SelectItem>
                  <SelectItem value="1year">1 Year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <RefreshCw className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Total Spent</p>
                    <p className="text-lg font-bold">₹{totalSpent.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    {getTrendIcon(spendingTrend)}
                    <span className={`text-xs ${getTrendColor(spendingTrend)}`}>
                      {Math.abs(spendingTrend)}%
                    </span>
                  </div>
                </div>
                <div className="mt-2">
                  <Progress value={75} className="h-1" />
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Orders</p>
                    <p className="text-lg font-bold">{totalOrders}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    {getTrendIcon(ordersTrend)}
                    <span className={`text-xs ${getTrendColor(ordersTrend)}`}>
                      {Math.abs(ordersTrend)}%
                    </span>
                  </div>
                </div>
                <div className="mt-2">
                  <Progress value={60} className="h-1" />
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Avg Order</p>
                    <p className="text-lg font-bold">₹{Math.round(averageOrderValue)}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    {getTrendIcon(8.2)}
                    <span className="text-xs text-apple-green">8.2%</span>
                  </div>
                </div>
                <div className="mt-2">
                  <Progress value={82} className="h-1" />
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Points Earned</p>
                    <p className="text-lg font-bold">{totalPointsEarned.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    {getTrendIcon(pointsTrend)}
                    <span className={`text-xs ${getTrendColor(pointsTrend)}`}>
                      {Math.abs(pointsTrend)}%
                    </span>
                  </div>
                </div>
                <div className="mt-2">
                  <Progress value={95} className="h-1" />
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="px-4 pb-20">
        <Tabs value={selectedTab} onValueChange={(value) => setSelectedTab(value as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="overview">
              <BarChart3 className="w-4 h-4 mr-1" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="spending">
              <DollarSign className="w-4 h-4 mr-1" />
              Spending
            </TabsTrigger>
            <TabsTrigger value="points">
              <Star className="w-4 h-4 mr-1" />
              Points
            </TabsTrigger>
            <TabsTrigger value="sustainability">
              <Target className="w-4 h-4 mr-1" />
              Impact
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Monthly Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Monthly Trends</span>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    Details
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={monthlySpending}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="month" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1c1c1e', 
                        border: '1px solid #333',
                        borderRadius: '8px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="amount" 
                      stroke="#007aff" 
                      strokeWidth={3}
                      dot={{ fill: '#007aff', strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Weekly Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Weekly Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={weeklyActivity}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="day" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1c1c1e', 
                        border: '1px solid #333',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="orders" fill="#007aff" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Top Vendors */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Your Top Vendors</span>
                  <Button variant="outline" size="sm">
                    View All
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {vendorRankings.slice(0, 3).map((vendor, index) => (
                    <motion.div
                      key={vendor.name}
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                          index === 0 ? 'bg-apple-yellow' :
                          index === 1 ? 'bg-apple-gray-3' :
                          'bg-apple-orange'
                        }`}>
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="font-semibold">{vendor.name}</h4>
                          <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                            <span>{vendor.orders} orders</span>
                            <span>₹{vendor.amount.toLocaleString()}</span>
                            <div className="flex items-center">
                              <Star className="w-3 h-3 text-apple-yellow fill-current mr-1" />
                              <span>{vendor.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      {vendor.favorite && (
                        <Heart className="w-4 h-4 text-apple-red fill-current" />
                      )}
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Spending Tab */}
          <TabsContent value="spending" className="space-y-6">
            {/* Category Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Spending by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={categoryBreakdown}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryBreakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  
                  <div className="space-y-3">
                    {categoryBreakdown.map((category, index) => (
                      <motion.div
                        key={category.name}
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center space-x-3">
                          <div 
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: category.color }}
                          />
                          <span className="text-sm">{category.name}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold">₹{category.amount.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">{category.value}%</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Monthly Spending Details */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Spending Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={monthlySpending}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="month" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1c1c1e', 
                        border: '1px solid #333',
                        borderRadius: '8px'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="amount" 
                      stroke="#007aff" 
                      fill="url(#colorAmount)"
                      strokeWidth={2}
                    />
                    <defs>
                      <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#007aff" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#007aff" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Points Tab */}
          <TabsContent value="points" className="space-y-6">
            {/* Points Sources */}
            <Card>
              <CardHeader>
                <CardTitle>Points Sources</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pointsBreakdown.map((source, index) => (
                    <motion.div
                      key={source.source}
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{source.source}</span>
                        <span className="text-sm font-bold">{source.points.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Progress 
                          value={source.percentage} 
                          className="flex-1 h-2"
                          style={{ 
                            '--progress-foreground': source.color 
                          } as React.CSSProperties}
                        />
                        <span className="text-xs text-muted-foreground w-8">
                          {source.percentage}%
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Points Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Points Earned Over Time</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={monthlySpending}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="month" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1c1c1e', 
                        border: '1px solid #333',
                        borderRadius: '8px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="points" 
                      stroke="#ff9500" 
                      strokeWidth={3}
                      dot={{ fill: '#ff9500', strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sustainability Tab */}
          <TabsContent value="sustainability" className="space-y-6">
            {/* Impact Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="w-5 h-5 mr-2 text-apple-green" />
                  Your Sustainability Impact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {sustainabilityMetrics.map((metric, index) => (
                    <motion.div
                      key={metric.metric}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{metric.metric}</h4>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-bold">{metric.value}%</span>
                          <Badge className="bg-apple-green text-white text-xs">
                            {metric.trend}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Current</span>
                          <span>Target: {metric.target}%</span>
                        </div>
                        <Progress value={metric.value} className="h-2" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Environmental Impact */}
            <Card>
              <CardHeader>
                <CardTitle>Environmental Impact Visualization</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={sustainabilityMetrics}>
                    <PolarGrid stroke="#333" />
                    <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10 }} />
                    <PolarRadiusAxis 
                      angle={90} 
                      domain={[0, 100]} 
                      tick={{ fontSize: 10 }}
                    />
                    <Radar
                      name="Current"
                      dataKey="value"
                      stroke="#30d158"
                      fill="#30d158"
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />
                    <Radar
                      name="Target"
                      dataKey="target"
                      stroke="#007aff"
                      fill="transparent"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                    />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Bottom Navigation */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t z-40"
      >
        <div className="grid grid-cols-5 py-2">
          {[
            { icon: BarChart3, label: 'Overview', active: selectedTab === 'overview' },
            { icon: DollarSign, label: 'Spending', active: selectedTab === 'spending' },
            { icon: Star, label: 'Points', active: selectedTab === 'points' },
            { icon: Target, label: 'Impact', active: selectedTab === 'sustainability' },
            { icon: ArrowUpRight, label: 'Back', onClick: () => onNavigate('profile') }
          ].map((item, index) => (
            <Button
              key={item.label}
              variant="ghost"
              className={`flex flex-col items-center py-2 h-auto ${
                item.active ? 'text-apple-blue' : ''
              }`}
              onClick={item.onClick || (() => setSelectedTab(item.label.toLowerCase() as any))}
            >
              <item.icon className="w-5 h-5 mb-1" />
              <span className="text-xs">{item.label}</span>
            </Button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}