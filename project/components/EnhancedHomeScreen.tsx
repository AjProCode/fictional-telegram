import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingCart, Upload, Package, User, Star, Zap, Gift, Crown, 
  Award, Trophy, MessageCircle, TrendingUp, Heart, Share2, 
  MapPin, Clock, Flame, Target, Sparkles, ChevronRight,
  Search, Filter, Bell, Settings, Camera, Mic, Scan,
  ThumbsUp, Eye, ShoppingBag, Bookmark, Calendar,
  Wind, Leaf, Truck, Shield, Diamond, Users, ArrowUp
} from 'lucide-react';
import { User as UserType, CartItem, Product } from '../App';
import { getCurrentLevel, getTierMultiplier, SEASONAL_EVENTS, STREAK_BONUSES } from './GameificationSystem';

interface EnhancedHomeScreenProps {
  user: UserType;
  cart: CartItem[];
  onNavigate: (screen: 'home' | 'vendor' | 'cart' | 'bills' | 'orders' | 'profile' | 'chat' | 'social' | 'rewards' | 'finder') => void;
  onSelectVendor: (vendor: string) => void;
  onSelectProduct: (product: Product) => void;
}

// Enhanced vendor data with more details
const enhancedVendors = [
  {
    id: 'spices_india',
    name: 'Maharaja Spice House',
    category: 'Spices & Condiments',
    image: 'https://images.unsplash.com/photo-1653379316270-49c7b3d70110?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzcGljZXMlMjBtYXJrZXR8ZW58MXx8fHwxNzU4ODg1NTU0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.7,
    deliveryTime: '15-20 min',
    specialOffer: '₹50 off on orders above ₹500',
    description: 'Est. 1947 • Direct from spice gardens of Kerala & Gujarat',
    totalProducts: '68+ authentic spices',
    location: 'Old Delhi',
    sustainability: 95,
    verified: true,
    trending: true,
    newArrival: false,
    premiumPartner: true,
    freeDelivery: true,
    instantDelivery: false,
    organicCertified: true,
    averageOrderValue: 450,
    totalOrders: 2840,
    customerSatisfaction: 4.8,
    responseTime: '< 2 min',
    specialties: ['Garam Masala', 'Saffron', 'Cardamom', 'Black Pepper'],
    workingHours: '6:00 AM - 10:00 PM',
    establishedYear: 1947,
    ownerStory: 'Fourth generation spice merchants preserving authentic Indian flavors'
  },
  {
    id: 'handloom_textiles',
    name: 'Bunkar Collective',
    category: 'Handloom & Textiles',
    image: 'https://images.unsplash.com/photo-1758278212585-c050f6ee5742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0ZXh0aWxlcyUyMGNsb3RoaW5nfGVufDF8fHx8MTc1ODg4NTU1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.5,
    deliveryTime: '2-3 days',
    specialOffer: 'Free shipping on handloom sarees',
    description: 'Supporting 200+ weaver families across India',
    totalProducts: '85+ textiles',
    location: 'Varanasi',
    sustainability: 100,
    verified: true,
    trending: false,
    newArrival: true,
    premiumPartner: true,
    freeDelivery: true,
    instantDelivery: false,
    organicCertified: false,
    averageOrderValue: 1250,
    totalOrders: 1420,
    customerSatisfaction: 4.6,
    responseTime: '< 5 min',
    specialties: ['Banarasi Silk', 'Khadi Cotton', 'Kalamkari', 'Block Prints'],
    workingHours: '9:00 AM - 7:00 PM',
    establishedYear: 2018,
    ownerStory: 'Empowering traditional weavers through direct-to-consumer platform'
  },
  {
    id: 'pottery_crafts',
    name: 'Khurja Ceramics Co.',
    category: 'Pottery & Home Decor',
    image: 'https://images.unsplash.com/photo-1716876995651-1ff85b65a6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBoYW5kaWNyYWZ0cyUyMHBvdHRlcnl8ZW58MXx8fHwxNzU4ODQ3Njg1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.6,
    deliveryTime: '1-2 days',
    specialOffer: 'Buy 3 get 20% off',
    description: 'Hand-thrown pottery from the ceramic capital of India',
    totalProducts: '42+ handicrafts',
    location: 'Khurja',
    sustainability: 90,
    verified: true,
    trending: true,
    newArrival: false,
    premiumPartner: false,
    freeDelivery: false,
    instantDelivery: true,
    organicCertified: false,
    averageOrderValue: 680,
    totalOrders: 980,
    customerSatisfaction: 4.7,
    responseTime: '< 3 min',
    specialties: ['Blue Pottery', 'Terracotta', 'Glazed Ceramics', 'Decorative Plates'],
    workingHours: '8:00 AM - 8:00 PM',
    establishedYear: 1960,
    ownerStory: 'Three generations of master potters creating timeless art'
  }
];

// Trending products
const trendingProducts = [
  {
    id: 'trending_1',
    name: 'Organic Garam Masala',
    price: 120,
    originalPrice: 150,
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300',
    vendor: 'Maharaja Spice House',
    category: 'Spices',
    rating: 4.8,
    trending: true,
    discount: 20,
    timeLeft: '2h 15m',
    soldCount: 240
  },
  {
    id: 'trending_2',
    name: 'Handwoven Khadi Kurta',
    price: 890,
    originalPrice: 1200,
    image: 'https://images.unsplash.com/photo-1583743089949-628adac3dd8a?w=300',
    vendor: 'Bunkar Collective',
    category: 'Clothing',
    rating: 4.6,
    trending: true,
    discount: 26,
    timeLeft: '5h 42m',
    soldCount: 89
  }
];

export function EnhancedHomeScreen({ user, cart, onNavigate, onSelectVendor, onSelectProduct }: EnhancedHomeScreenProps) {
  const [selectedTab, setSelectedTab] = useState<'discover' | 'trending' | 'nearby' | 'rewards'>('discover');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  const currentLevel = getCurrentLevel(user.pointsLifetime);
  const multiplier = getTierMultiplier(user.pointsTier);
  const currentStreak = STREAK_BONUSES.find(bonus => bonus.days <= user.streakDays) || STREAK_BONUSES[0];
  const activeEvent = SEASONAL_EVENTS.find(event => 
    new Date() >= event.startDate && new Date() <= event.endDate
  );

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const personalizedGreeting = (() => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    if (hour < 20) return 'Good Evening';
    return 'Good Night';
  })();

  return (
    <div className="min-h-screen bg-background">
      {/* Enhanced Header with Quick Actions */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b"
      >
        <div className="p-4 space-y-4">
          {/* Top row with greeting and actions */}
          <div className="flex items-center justify-between">
            <div>
              <motion.h1 
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="text-xl font-bold"
              >
                {personalizedGreeting}, {user.name}! 👋
              </motion.h1>
              <p className="text-sm text-muted-foreground">
                {currentTime.toLocaleDateString('en-IN', { 
                  weekday: 'long', 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline" 
                size="icon"
                className="relative"
                onClick={() => onNavigate('profile')}
              >
                <Bell className="w-4 h-4" />
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute -top-1 -right-1 w-3 h-3 bg-apple-red rounded-full"
                />
              </Button>
              
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => setIsSearching(!isSearching)}
              >
                <Search className="w-4 h-4" />
              </Button>

              <Button 
                variant="outline" 
                size="icon" 
                className="relative"
                onClick={() => onNavigate('cart')}
              >
                <ShoppingCart className="w-4 h-4" />
                {cartItemCount > 0 && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-apple-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                  >
                    {cartItemCount}
                  </motion.div>
                )}
              </Button>
            </div>
          </div>

          {/* Enhanced Level Progress with Streak */}
          <Card className="p-4 bg-gradient-to-r from-apple-blue/10 to-apple-purple/10 border-apple-blue/20">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${currentLevel.color}20`, border: `2px solid ${currentLevel.color}` }}
                >
                  <currentLevel.icon className="w-5 h-5" style={{ color: currentLevel.color }} />
                </div>
                <div>
                  <h3 className="font-bold">{currentLevel.name}</h3>
                  <p className="text-xs text-muted-foreground">Level {currentLevel.level}</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="flex items-center space-x-1">
                  <Flame className="w-4 h-4 text-apple-orange" />
                  <span className="font-bold text-apple-orange">{user.streakDays}</span>
                </div>
                <p className="text-xs text-muted-foreground">{currentStreak.title}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{user.points.toLocaleString()} points</span>
                <span className="text-apple-green">+{multiplier}x bonus</span>
              </div>
              <Progress value={75} className="h-2 bg-background" />
            </div>
          </Card>

          {/* Seasonal Event Banner */}
          {activeEvent && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative overflow-hidden"
            >
              <Card className="p-4 bg-gradient-to-r from-apple-orange/20 to-apple-red/20 border-apple-orange/30">
                <motion.div 
                  animate={{ x: [0, 100, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
                />
                <div className="relative z-10 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-apple-orange">🎉 {activeEvent.name}</h4>
                    <p className="text-sm text-muted-foreground">{activeEvent.description}</p>
                  </div>
                  <Badge className="bg-apple-orange text-white">
                    {activeEvent.specialMultiplier}x Points!
                  </Badge>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Enhanced Search Bar */}
          <AnimatePresence>
            {isSearching && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="flex space-x-2">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search products, vendors, or categories..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-12 py-3 bg-input rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-apple-blue"
                    />
                    <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex space-x-1">
                      <Button variant="ghost" size="icon" className="w-8 h-8">
                        <Camera className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="w-8 h-8">
                        <Mic className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <Button 
                    variant="outline"
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    <Filter className="w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="px-4 pb-20">
        {/* Quick Action Cards */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-4 gap-3 mb-6"
        >
          {[
            { icon: Scan, label: 'Scan', action: () => onNavigate('bills'), color: 'apple-blue' },
            { icon: MessageCircle, label: 'Assistant', action: () => onNavigate('chat'), color: 'apple-green' },
            { icon: Gift, label: 'Rewards', action: () => onNavigate('rewards'), color: 'apple-orange' },
            { icon: Search, label: 'AI Finder', action: () => onNavigate('finder'), color: 'apple-purple' }
          ].map((item, index) => (
            <motion.div
              key={item.label}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Card 
                className="p-4 text-center cursor-pointer hover:shadow-lg transition-all"
                onClick={item.action}
              >
                <item.icon className={`w-6 h-6 mx-auto mb-2 text-${item.color}`} />
                <p className="text-xs font-medium">{item.label}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Navigation Tabs */}
        <Tabs value={selectedTab} onValueChange={(value) => setSelectedTab(value as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="discover" className="text-xs">
              <Sparkles className="w-4 h-4 mr-1" />
              Discover
            </TabsTrigger>
            <TabsTrigger value="trending" className="text-xs">
              <TrendingUp className="w-4 h-4 mr-1" />
              Trending
            </TabsTrigger>
            <TabsTrigger value="nearby" className="text-xs">
              <MapPin className="w-4 h-4 mr-1" />
              Nearby
            </TabsTrigger>
            <TabsTrigger value="rewards" className="text-xs">
              <Trophy className="w-4 h-4 mr-1" />
              Rewards
            </TabsTrigger>
          </TabsList>

          {/* Discover Tab */}
          <TabsContent value="discover" className="space-y-6">
            {/* Personalized Recommendations */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Recommended for You</h3>
                <Button variant="ghost" size="sm">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
              
              <ScrollArea className="w-full whitespace-nowrap">
                <div className="flex space-x-4 pb-4">
                  {trendingProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -5 }}
                      className="flex-shrink-0 w-48"
                    >
                      <Card className="overflow-hidden cursor-pointer hover:shadow-lg transition-all">
                        <div className="relative">
                          <ImageWithFallback
                            src={product.image}
                            alt={product.name}
                            className="w-full h-32 object-cover"
                          />
                          <div className="absolute top-2 left-2">
                            <Badge className="bg-apple-red text-white text-xs">
                              {product.discount}% OFF
                            </Badge>
                          </div>
                          <div className="absolute top-2 right-2">
                            <Button variant="ghost" size="icon" className="w-8 h-8 bg-black/20 hover:bg-black/40">
                              <Heart className="w-4 h-4 text-white" />
                            </Button>
                          </div>
                          {product.trending && (
                            <div className="absolute bottom-2 left-2">
                              <Badge className="bg-apple-orange text-white text-xs">
                                🔥 Trending
                              </Badge>
                            </div>
                          )}
                        </div>
                        <CardContent className="p-3">
                          <h4 className="font-semibold text-sm mb-1 line-clamp-2">{product.name}</h4>
                          <p className="text-xs text-muted-foreground mb-2">{product.vendor}</p>
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="font-bold text-sm">₹{product.price}</span>
                              <span className="text-xs text-muted-foreground line-through ml-1">
                                ₹{product.originalPrice}
                              </span>
                            </div>
                            <div className="flex items-center">
                              <Star className="w-3 h-3 text-apple-yellow fill-current" />
                              <span className="text-xs ml-1">{product.rating}</span>
                            </div>
                          </div>
                          <div className="mt-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-apple-red">⏰ {product.timeLeft} left</span>
                              <span className="text-muted-foreground">{product.soldCount} sold</span>
                            </div>
                            <Progress value={75} className="h-1 mt-1" />
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </ScrollArea>
            </motion.div>

            {/* Enhanced Vendor Grid */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Featured Vendors</h3>
                <Button variant="ghost" size="sm">
                  View All
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
              
              <div className="space-y-4">
                {enhancedVendors.map((vendor, index) => (
                  <motion.div
                    key={vendor.id}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card 
                      className="overflow-hidden cursor-pointer hover:shadow-lg transition-all"
                      onClick={() => onSelectVendor(vendor.id)}
                    >
                      <div className="relative">
                        <ImageWithFallback
                          src={vendor.image}
                          alt={vendor.name}
                          className="w-full h-48 object-cover"
                        />
                        
                        {/* Overlay badges */}
                        <div className="absolute top-3 left-3 flex flex-col space-y-2">
                          {vendor.verified && (
                            <Badge className="bg-apple-blue text-white text-xs">
                              <Shield className="w-3 h-3 mr-1" />
                              Verified
                            </Badge>
                          )}
                          {vendor.trending && (
                            <Badge className="bg-apple-orange text-white text-xs">
                              <TrendingUp className="w-3 h-3 mr-1" />
                              Trending
                            </Badge>
                          )}
                          {vendor.newArrival && (
                            <Badge className="bg-apple-green text-white text-xs">
                              ✨ New
                            </Badge>
                          )}
                        </div>

                        <div className="absolute top-3 right-3 flex flex-col space-y-2">
                          {vendor.premiumPartner && (
                            <Badge className="bg-apple-purple text-white text-xs">
                              <Diamond className="w-3 h-3 mr-1" />
                              Premium
                            </Badge>
                          )}
                          <Button variant="ghost" size="icon" className="w-8 h-8 bg-black/20 hover:bg-black/40">
                            <Heart className="w-4 h-4 text-white" />
                          </Button>
                        </div>

                        {/* Delivery options */}
                        <div className="absolute bottom-3 left-3 flex space-x-2">
                          {vendor.freeDelivery && (
                            <Badge className="bg-black/60 text-white text-xs">
                              <Truck className="w-3 h-3 mr-1" />
                              Free Delivery
                            </Badge>
                          )}
                          {vendor.instantDelivery && (
                            <Badge className="bg-black/60 text-white text-xs">
                              <Zap className="w-3 h-3 mr-1" />
                              Instant
                            </Badge>
                          )}
                        </div>
                      </div>

                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h3 className="font-bold text-lg mb-1">{vendor.name}</h3>
                            <p className="text-sm text-muted-foreground mb-2">{vendor.description}</p>
                            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                              <span>📍 {vendor.location}</span>
                              <span>🕒 {vendor.deliveryTime}</span>
                            </div>
                          </div>
                        </div>

                        {/* Rating and stats */}
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-apple-yellow fill-current" />
                              <span className="ml-1 font-semibold">{vendor.rating}</span>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {vendor.totalOrders}+ orders
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            {vendor.organicCertified && (
                              <Leaf className="w-4 h-4 text-apple-green" />
                            )}
                            <div className="flex items-center">
                              <div className="w-2 h-2 bg-apple-green rounded-full mr-1"></div>
                              <span className="text-xs text-muted-foreground">Open</span>
                            </div>
                          </div>
                        </div>

                        {/* Specialties */}
                        <div className="mb-3">
                          <p className="text-xs text-muted-foreground mb-1">Specialties:</p>
                          <div className="flex flex-wrap gap-1">
                            {vendor.specialties.slice(0, 3).map((specialty, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {specialty}
                              </Badge>
                            ))}
                            {vendor.specialties.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{vendor.specialties.length - 3} more
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Special offer */}
                        {vendor.specialOffer && (
                          <div className="bg-apple-orange/10 text-apple-orange p-2 rounded text-xs">
                            🎯 {vendor.specialOffer}
                          </div>
                        )}

                        {/* Sustainability score */}
                        <div className="mt-3 pt-3 border-t">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-muted-foreground">Sustainability Score</span>
                            <span className="font-semibold text-apple-green">{vendor.sustainability}/100</span>
                          </div>
                          <Progress value={vendor.sustainability} className="h-1 mt-1" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </TabsContent>

          {/* Other tabs content */}
          <TabsContent value="trending">
            <div className="text-center py-8">
              <TrendingUp className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-bold mb-2">Trending Now</h3>
              <p className="text-muted-foreground">Discover what's popular in your area</p>
            </div>
          </TabsContent>

          <TabsContent value="nearby">
            <div className="text-center py-8">
              <MapPin className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-bold mb-2">Nearby Vendors</h3>
              <p className="text-muted-foreground">Find local businesses near you</p>
            </div>
          </TabsContent>

          <TabsContent value="rewards">
            <div className="text-center py-8">
              <Trophy className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-bold mb-2">Rewards Hub</h3>
              <p className="text-muted-foreground">Exclusive offers and loyalty rewards</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Enhanced Bottom Navigation */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t z-40"
      >
        <div className="grid grid-cols-5 py-2">
          {[
            { icon: Sparkles, label: 'Discover', screen: 'home' as const, active: true },
            { icon: Search, label: 'Search', screen: 'vendor' as const },
            { icon: ShoppingCart, label: 'Cart', screen: 'cart' as const, badge: cartItemCount },
            { icon: Package, label: 'Orders', screen: 'orders' as const },
            { icon: User, label: 'Profile', screen: 'profile' as const }
          ].map((item, index) => (
            <Button
              key={item.label}
              variant="ghost"
              className={`flex flex-col items-center py-2 h-auto relative ${
                item.active ? 'text-apple-blue' : ''
              }`}
              onClick={() => onNavigate(item.screen)}
            >
              <item.icon className="w-5 h-5 mb-1" />
              <span className="text-xs">{item.label}</span>
              {item.badge && item.badge > 0 && (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 right-4 bg-apple-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                >
                  {item.badge}
                </motion.div>
              )}
            </Button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}