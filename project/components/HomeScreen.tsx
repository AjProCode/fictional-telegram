import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ShoppingCart, Upload, Package, User, Star, Zap, Gift, Crown, Award, Trophy, MessageCircle } from 'lucide-react';
import { User as UserType, CartItem } from '../App';

interface HomeScreenProps {
  user: UserType;
  cart: CartItem[];
  onNavigate: (screen: 'home' | 'vendor' | 'cart' | 'bills' | 'orders' | 'profile' | 'chat') => void;
  onSelectVendor: (vendor: string) => void;
}

const vendors = [
  {
    id: 'spices_india',
    name: 'Maharaja Spice House',
    category: 'Spices & Condiments',
    image: 'https://images.unsplash.com/photo-1653379316270-49c7b3d70110?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzcGljZXMlMjBtYXJrZXR8ZW58MXx8fHwxNzU4ODg1NTU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.7,
    deliveryTime: '15-20 min',
    specialOffer: '₹50 off on orders above ₹500',
    description: 'Est. 1947 • Direct from spice gardens of Kerala & Gujarat',
    totalProducts: '68+ authentic spices',
    location: 'Old Delhi'
  },
  {
    id: 'handloom_textiles',
    name: 'Bunkar Collective',
    category: 'Handloom & Textiles',
    image: 'https://images.unsplash.com/photo-1758278212585-c050f6ee5742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0ZXh0aWxlcyUyMGNsb3RoaW5nfGVufDF8fHx8MTc1ODg4NTU1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.5,
    deliveryTime: '2-3 days',
    specialOffer: 'Free shipping on handloom sarees',
    description: 'Supporting 200+ weaver families across India',
    totalProducts: '85+ textiles',
    location: 'Varanasi'
  },
  {
    id: 'pottery_crafts',
    name: 'Khurja Ceramics Co.',
    category: 'Pottery & Home Decor',
    image: 'https://images.unsplash.com/photo-1716876995651-1ff85b65a6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBoYW5kaWNyYWZ0cyUyMHBvdHRlcnl8ZW58MXx8fHwxNzU4ODQ3Njg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.6,
    deliveryTime: '1-2 days',
    specialOffer: 'Buy 3 get 20% off',
    description: 'Hand-thrown pottery from the ceramic capital of India',
    totalProducts: '42+ handicrafts',
    location: 'Khurja, UP'
  },
  {
    id: 'organic_foods',
    name: 'Kisan Fresh Direct',
    category: 'Organic Produce',
    image: 'https://images.unsplash.com/photo-1509358740172-f77c168f6312?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBvcmdhbmljJTIwZm9vZHxlbnwxfHx8fDE3NTg4ODU1NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.8,
    deliveryTime: '6-8 hours',
    specialOffer: '₹25 off first order + free delivery',
    description: 'Farm-to-table organic vegetables & millets',
    totalProducts: '95+ fresh items',
    location: 'Punjab'
  },
  {
    id: 'ayurvedic_herbs',
    name: 'Vaidya Herbal',
    category: 'Ayurveda & Wellness',
    image: 'https://images.unsplash.com/photo-1758525732480-8df43412b54c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjBheXVydmVkaWMlMjBwcm9kdWN0cyUyMG5hdHVyYWx8ZW58MXx8fHwxNzU4ODkyMzA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.7,
    deliveryTime: '1-2 days',
    specialOffer: 'Free consultation with orders ₹1000+',
    description: 'Certified organic herbs from Himalayan valleys',
    totalProducts: '38+ ayurvedic items',
    location: 'Rishikesh'
  },
  {
    id: 'brass_utensils',
    name: 'Moradabad Brass Works',
    category: 'Brass & Copper Utensils',
    image: 'https://images.unsplash.com/photo-1753166332263-86ca9a1fe242?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFzcyUyMHV0ZW5zaWxzJTIwdHJhZGl0aW9uYWwlMjBpbmRpYW58ZW58MXx8fHwxNzU4ODkyMzE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.4,
    deliveryTime: '2-3 days',
    specialOffer: 'Bulk orders 15% off',
    description: '100+ years of traditional metalwork craftsmanship',
    totalProducts: '28+ utensils',
    location: 'Moradabad'
  },
  {
    id: 'tribal_art',
    name: 'Tribal Arts Collective',
    category: 'Tribal Arts & Crafts',
    image: 'https://images.unsplash.com/photo-1652379718270-dae57d6fc6c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBoYW5kaWNyYWZ0cyUyMGZ1cm5pdHVyZSUyMGluZGlhbnxlbnwxfHx8fDE3NTg4OTIzMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.6,
    deliveryTime: '3-5 days',
    specialOffer: 'Festival special: 25% off',
    description: 'Empowering 50+ tribal artists across central India',
    totalProducts: '32+ unique arts',
    location: 'Bastar, Chhattisgarh'
  },
  {
    id: 'leather_goods',
    name: 'Kolhapuri Chappal House',
    category: 'Leather Goods',
    image: 'https://images.unsplash.com/photo-1758278212585-c050f6ee5742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0ZXh0aWxlcyUyMGNsb3RoaW5nfGVufDF8fHx8MTc1ODg4NTU1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.3,
    deliveryTime: '3-4 days',
    specialOffer: 'Free shoe care kit with purchase',
    description: 'Authentic Kolhapuri chappals & leather accessories',
    totalProducts: '24+ leather items',
    location: 'Kolhapur, Maharashtra'
  }
];

const categories = [
  { name: 'Spices', icon: '🌶️', vendor: 'spices_india', count: '68+ items' },
  { name: 'Textiles', icon: '🧵', vendor: 'handloom_textiles', count: '85+ items' },
  { name: 'Pottery', icon: '🏺', vendor: 'pottery_crafts', count: '42+ items' },
  { name: 'Organic', icon: '🥕', vendor: 'organic_foods', count: '95+ items' },
  { name: 'Ayurveda', icon: '🌿', vendor: 'ayurvedic_herbs', count: '38+ items' },
  { name: 'Brass', icon: '🪔', vendor: 'brass_utensils', count: '28+ items' },
  { name: 'Tribal Art', icon: '🎨', vendor: 'tribal_art', count: '32+ items' },
  { name: 'Leather', icon: '👞', vendor: 'leather_goods', count: '24+ items' }
];

export function HomeScreen({ user, cart, onNavigate, onSelectVendor }: HomeScreenProps) {
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'platinum': return <Crown className="w-4 h-4" />;
      case 'gold': return <Trophy className="w-4 h-4" />;
      case 'silver': return <Award className="w-4 h-4" />;
      default: return <Zap className="w-4 h-4" />;
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'platinum': return 'bg-purple-600';
      case 'gold': return 'bg-yellow-500';
      case 'silver': return 'bg-gray-400';
      default: return 'bg-orange-600';
    }
  };

  const getNextTierTarget = (tier: string, lifetimePoints: number) => {
    switch (tier) {
      case 'bronze': return { next: 'Silver', target: 2000, current: lifetimePoints };
      case 'silver': return { next: 'Gold', target: 5000, current: lifetimePoints };
      case 'gold': return { next: 'Platinum', target: 10000, current: lifetimePoints };
      default: return null;
    }
  };

  const nextTier = getNextTierTarget(user.pointsTier, user.pointsLifetime);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card text-white px-6 pt-12 pb-6 apple-card border-b">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black tracking-tight">SwaDesi</h1>
            <p className="text-apple-gray-6 text-sm font-semibold mt-1">Made in India Marketplace</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-3 ${getTierColor(user.pointsTier)} rounded-2xl px-4 py-2 apple-shadow`}>
              {getTierIcon(user.pointsTier)}
              <div className="text-right">
                <div className="text-sm font-bold">{user.points}</div>
                <div className="text-xs opacity-80 capitalize font-medium">{user.pointsTier}</div>
              </div>
            </div>
            
            <Button
              size="sm"
              variant="secondary"
              className="relative apple-button bg-secondary hover:bg-accent rounded-2xl p-3"
              onClick={() => onNavigate('cart')}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-apple-red border-2 border-card">
                  {cartItemCount}
                </Badge>
              )}
            </Button>
            
            <Button
              size="sm"
              variant="secondary"
              className="apple-button bg-secondary hover:bg-accent rounded-2xl p-3"
              onClick={() => onNavigate('profile')}
            >
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
        
        {/* Progress to next tier */}
        {nextTier && (
          <div className="mt-6 bg-secondary/50 rounded-2xl p-4 apple-card">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-semibold">Progress to {nextTier.next}</span>
              <span className="text-sm font-bold text-apple-gray-3">{nextTier.current}/{nextTier.target}</span>
            </div>
            <div className="w-full bg-accent rounded-full h-3 overflow-hidden">
              <div 
                className="bg-apple-blue h-3 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${Math.min(100, (nextTier.current / nextTier.target) * 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Welcome Message */}
      <div className="px-6 py-6 bg-background">
        <h2 className="font-black text-xl tracking-tight">Welcome back, {user.name}!</h2>
        <p className="text-apple-gray-6 font-semibold mt-1">Discover amazing Made in India products</p>
        
        {/* Daily streak */}
        <div className="mt-6 flex items-center gap-4 bg-apple-green p-4 rounded-2xl text-white apple-shadow-lg">
          <div className="bg-white/20 rounded-full p-2">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <div className="font-black text-base">Daily Streak: {user.streakDays} days</div>
            <div className="text-sm opacity-90 font-medium">Keep shopping to maintain your streak!</div>
          </div>
        </div>
      </div>

      {/* Enhanced Quick Actions */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-apple-blue rounded-2xl apple-shadow-lg overflow-hidden">
            <Button
              variant="ghost"
              className="flex flex-col gap-3 h-auto p-5 w-full text-white hover:bg-white/10 apple-button"
              onClick={() => onNavigate('bills')}
            >
              <div className="bg-white/20 rounded-full p-2">
                <Upload className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold tracking-wide">Upload Bill</span>
              <Badge className="text-xs bg-apple-yellow text-black font-bold px-2 py-1 rounded-full">Earn 5%+</Badge>
            </Button>
          </div>
          
          <div className="bg-apple-purple rounded-2xl apple-shadow-lg overflow-hidden">
            <Button
              variant="ghost"
              className="flex flex-col gap-3 h-auto p-5 w-full text-white hover:bg-white/10 apple-button"
              onClick={() => onNavigate('orders')}
            >
              <div className="bg-white/20 rounded-full p-2">
                <Package className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold tracking-wide">My Orders</span>
            </Button>
          </div>
          
          <div className="bg-apple-orange rounded-2xl apple-shadow-lg overflow-hidden">
            <Button
              variant="ghost"
              className="flex flex-col gap-3 h-auto p-5 w-full text-white hover:bg-white/10 apple-button"
              onClick={() => onNavigate('profile')}
            >
              <div className="bg-white/20 rounded-full p-2">
                <Gift className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold tracking-wide">Rewards</span>
              <Badge className="text-xs bg-apple-yellow text-black font-bold px-2 py-1 rounded-full">{user.points} pts</Badge>
            </Button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 pb-6">
        <h3 className="mb-4 font-black text-xl tracking-tight">Shop by Category</h3>
        <div className="grid grid-cols-4 gap-3">
          {categories.map((category) => (
            <Button
              key={category.name}
              variant="outline"
              className="flex flex-col gap-2 h-auto p-4 apple-card apple-button border-secondary hover:bg-secondary/50"
              onClick={() => onSelectVendor(category.vendor)}
            >
              <span className="text-2xl">{category.icon}</span>
              <span className="text-xs font-semibold tracking-wide text-center leading-tight">{category.name}</span>
              <span className="text-xs text-apple-gray-6 font-medium">{category.count}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Featured Vendors */}
      <div className="px-6 pb-8">
        <h3 className="mb-4 font-black text-xl tracking-tight">Featured Vendors</h3>
        <div className="space-y-4">
          {vendors.slice(0, 6).map((vendor) => (
            <div key={vendor.id} className="apple-card overflow-hidden apple-shadow">
              <div 
                className="flex cursor-pointer apple-button"
                onClick={() => onSelectVendor(vendor.id)}
              >
                <div className="w-28 h-28 relative">
                  <ImageWithFallback
                    src={vendor.image}
                    alt={vendor.name}
                    className="w-full h-full object-cover rounded-l-xl"
                  />
                </div>
                
                <div className="flex-1 p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-bold text-base tracking-tight">{vendor.name}</h4>
                      <p className="text-sm text-apple-gray-6 font-medium mt-1">{vendor.category}</p>
                      <p className="text-xs text-apple-gray-5 font-medium mt-1">{vendor.description}</p>
                      
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-apple-yellow text-apple-yellow" />
                          <span className="text-sm font-semibold">{vendor.rating}</span>
                        </div>
                        <span className="text-xs text-apple-gray-6">•</span>
                        <span className="text-sm font-medium text-apple-gray-6">{vendor.deliveryTime}</span>
                        <span className="text-xs text-apple-gray-6">•</span>
                        <span className="text-xs font-medium text-apple-gray-5">{vendor.location}</span>
                      </div>
                    </div>
                    
                    <Badge className="bg-apple-green/20 text-apple-green text-xs font-bold px-3 py-1 rounded-full">
                      Made in India
                    </Badge>
                  </div>
                  
                  {vendor.specialOffer && (
                    <Badge variant="secondary" className="mt-3 text-xs font-semibold bg-secondary/80 px-3 py-1 rounded-full">
                      {vendor.specialOffer}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom spacing */}
      <div className="h-8"></div>

      {/* Floating Chat Button */}
      <Button
        onClick={() => onNavigate('chat')}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-apple-blue to-apple-purple shadow-2xl border-2 border-white/20 z-50"
        size="icon"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </Button>
    </div>
  );
}