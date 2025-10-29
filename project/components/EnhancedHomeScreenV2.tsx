import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingCart, Upload, Package, User, Star, Zap, Gift, Crown, 
  Award, Trophy, MessageCircle, TrendingUp, Heart, Share2, 
  MapPin, Clock, Flame, Target, Sparkles, ChevronRight,
  Search, Filter, Bell, Settings, Camera, Mic, Scan,
  ThumbsUp, Eye, ShoppingBag, Bookmark, Calendar,
  Wind, Leaf, Truck, Shield, Diamond, Users, ArrowUp,
  Globe, DollarSign, Info, Plus, Lightbulb
} from 'lucide-react';
import { User as UserType, CartItem, Product } from '../App';
import { getCurrentLevel, getTierMultiplier } from './GameificationSystem';
import { 
  InfoPanel, 
  EconomicImpactPanel, 
  ProductInfoPanel,
  PointsPanel,
  AchievementPanel,
  TipPanel,
  StatsPanel 
} from './InfoPanel';

interface EnhancedHomeScreenV2Props {
  user: UserType;
  cart: CartItem[];
  onNavigate: (screen: any) => void;
  onSelectVendor: (vendor: string) => void;
  onSelectProduct: (product: Product) => void;
}

const FEATURED_PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    name: 'Kashmiri Saffron Premium',
    price: 899,
    image: 'https://images.unsplash.com/photo-1653379316270-49c7b3d70110?w=400',
    vendor: 'Maharaja Spice House',
    category: 'Spices',
    description: 'Pure Kashmiri saffron threads, Grade A quality',
    madeInIndia: true,
    rating: 4.8,
    inStock: true,
  },
  {
    id: 'prod_2',
    name: 'Handwoven Banarasi Silk Saree',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1758278212585-c050f6ee5742?w=400',
    vendor: 'Bunkar Collective',
    category: 'Textiles',
    description: 'Traditional Banarasi silk saree with intricate designs',
    madeInIndia: true,
    rating: 4.9,
    inStock: true,
  },
  {
    id: 'prod_3',
    name: 'Khurja Blue Pottery Set',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1716876995651-1ff85b65a6d9?w=400',
    vendor: 'Khurja Ceramics Co.',
    category: 'Home Decor',
    description: 'Hand-painted blue pottery dinner set (6 pieces)',
    madeInIndia: true,
    rating: 4.7,
    inStock: true,
  },
];

export const EnhancedHomeScreenV2: React.FC<EnhancedHomeScreenV2Props> = ({
  user,
  cart,
  onNavigate,
  onSelectVendor,
  onSelectProduct,
}) => {
  const [showTip, setShowTip] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const { level, tier } = getCurrentLevel(user.pointsLifetime);
  const tierMultiplier = getTierMultiplier(user.pointsTier);

  // Calculate economic impact
  const totalSpent = user.totalSpent || 2500; // Default demo value if no spending yet
  const madeInIndiaSpent = totalSpent * 0.75; // Assume 75% Made in India
  const gdpContribution = Math.floor(madeInIndiaSpent * 0.18); // 18% GDP impact
  const jobsSupported = Math.floor(madeInIndiaSpent / 5000); // 1 job per ₹5000

  const categories = [
    { id: 'all', name: 'All', icon: <Grid className="w-4 h-4" /> },
    { id: 'spices', name: 'Spices', icon: <Flame className="w-4 h-4" /> },
    { id: 'textiles', name: 'Textiles', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'pottery', name: 'Pottery', icon: <Trophy className="w-4 h-4" /> },
    { id: 'jewelry', name: 'Jewelry', icon: <Diamond className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-black pb-24">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-gray-800">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl text-white mb-1">
                Hello, <span className="text-orange-500">{user.name.split(' ')[0]}</span>
              </h1>
              <div className="flex items-center gap-2">
                <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-0">
                  Level {level} • {tier.toUpperCase()}
                </Badge>
                <div className="flex items-center gap-1 text-sm text-yellow-400">
                  <Zap className="w-4 h-4" />
                  <span>{user.points}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="ghost"
                className="relative"
                onClick={() => onNavigate('cart')}
              >
                <ShoppingCart className="w-5 h-5 text-white" />
                {cart.length > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-red-500 border-0">
                    {cart.length}
                  </Badge>
                )}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onNavigate('profile')}
              >
                <User className="w-5 h-5 text-white" />
              </Button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search Made in India products..."
              className="w-full bg-gray-900 border border-gray-800 rounded-2xl pl-11 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
              onClick={() => onNavigate('finder')}
              readOnly
            />
            <Button
              size="sm"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-500 hover:bg-orange-600 text-white border-0"
              onClick={() => onNavigate('finder')}
            >
              <Scan className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 pt-4 space-y-6">
        {/* Tip Panel */}
        {showTip && (
          <TipPanel
            tip="Shop more Made in India products to unlock special rewards and boost your GDP impact!"
            dismissible
            onDismiss={() => setShowTip(false)}
          />
        )}

        {/* Economic Impact Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl text-white">Your Impact</h2>
            <Button 
              size="sm" 
              variant="ghost" 
              className="text-orange-500"
              onClick={() => onNavigate('analytics')}
            >
              View All
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          <EconomicImpactPanel
            totalSpent={totalSpent}
            madeInIndiaSpent={madeInIndiaSpent}
            gdpContribution={gdpContribution}
            jobsSupported={jobsSupported}
          />
        </div>

        {/* Quick Stats */}
        <div>
          <h2 className="text-xl text-white mb-4">Quick Stats</h2>
          <div className="grid grid-cols-2 gap-3">
            <StatsPanel
              label="Total Orders"
              value={user.totalSpent > 0 ? Math.floor(totalSpent / 300) : 0}
              change={12}
              icon={<Package className="w-5 h-5 text-blue-400" />}
            />
            <StatsPanel
              label="Points Earned"
              value={user.pointsLifetime}
              change={25}
              icon={<Zap className="w-5 h-5 text-yellow-400" />}
            />
            <StatsPanel
              label="Streak Days"
              value={user.streakDays || 0}
              change={5}
              icon={<Flame className="w-5 h-5 text-orange-400" />}
            />
            <StatsPanel
              label="Made in India"
              value="75%"
              icon={<Globe className="w-5 h-5 text-green-400" />}
            />
          </div>
        </div>

        {/* Achievement Preview */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl text-white">Current Challenge</h2>
            <Button 
              size="sm" 
              variant="ghost" 
              className="text-orange-500"
              onClick={() => onNavigate('rewards')}
            >
              View All
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          <AchievementPanel
            title="First Purchase Master"
            description="Complete your first 5 Made in India purchases"
            progress={Math.min(3, Math.floor(totalSpent / 300))}
            maxProgress={5}
            reward="+500 Points"
            icon={<ShoppingBag className="w-6 h-6 text-yellow-500" />}
          />
        </div>

        {/* Featured Products */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl text-white">Featured Products</h2>
            <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
              🇮🇳 Made in India
            </Badge>
          </div>

          <div className="space-y-4">
            {FEATURED_PRODUCTS.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => onSelectProduct(product)}
                className="bg-gradient-to-br from-gray-900/60 to-gray-900/40 border border-gray-800 rounded-2xl p-4 hover:border-orange-500/50 transition-all cursor-pointer active:scale-98"
              >
                <div className="flex gap-4">
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-gray-800">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    {product.madeInIndia && (
                      <Badge className="absolute top-2 left-2 bg-green-500 text-white border-0 text-xs px-1.5 py-0.5">
                        🇮🇳
                      </Badge>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-white mb-1 truncate">{product.name}</h3>
                    <p className="text-sm text-gray-400 mb-2 truncate">{product.vendor}</p>
                    
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        <span className="text-sm text-white">{product.rating}</span>
                      </div>
                      <div className="w-1 h-1 bg-gray-600 rounded-full" />
                      <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                        {product.category}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-xl text-white">
                        ₹{product.price.toLocaleString()}
                      </div>
                      <Button
                        size="sm"
                        className="bg-orange-500 hover:bg-orange-600 text-white border-0"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Add
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Product Info Panel Preview */}
                <div className="mt-3 pt-3 border-t border-gray-800">
                  <PointsPanel
                    pointsToEarn={Math.floor(product.price * 0.1)}
                    tierBonus={Math.floor(product.price * 0.1 * (tierMultiplier - 1))}
                    madeInIndiaBonus={product.madeInIndia ? Math.floor(product.price * 0.05) : 0}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-xl text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('finder')}
              className="bg-gradient-to-br from-orange-500/20 to-red-500/10 border border-orange-500/30 rounded-2xl p-4 text-left hover:border-orange-500/50 transition-all"
            >
              <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mb-3">
                <Search className="w-6 h-6 text-orange-400" />
              </div>
              <div className="text-white mb-1">Find Alternatives</div>
              <div className="text-xs text-gray-400">AI-powered search</div>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('bills')}
              className="bg-gradient-to-br from-blue-500/20 to-purple-500/10 border border-blue-500/30 rounded-2xl p-4 text-left hover:border-blue-500/50 transition-all"
            >
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-3">
                <Upload className="w-6 h-6 text-blue-400" />
              </div>
              <div className="text-white mb-1">Upload Bill</div>
              <div className="text-xs text-gray-400">Earn extra points</div>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('assistant')}
              className="bg-gradient-to-br from-purple-500/20 to-pink-500/10 border border-purple-500/30 rounded-2xl p-4 text-left hover:border-purple-500/50 transition-all"
            >
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-3">
                <MessageCircle className="w-6 h-6 text-purple-400" />
              </div>
              <div className="text-white mb-1">Ask Assistant</div>
              <div className="text-xs text-gray-400">AI shopping help</div>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('social')}
              className="bg-gradient-to-br from-green-500/20 to-emerald-500/10 border border-green-500/30 rounded-2xl p-4 text-left hover:border-green-500/50 transition-all"
            >
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mb-3">
                <Users className="w-6 h-6 text-green-400" />
              </div>
              <div className="text-white mb-1">Community</div>
              <div className="text-xs text-gray-400">Connect & share</div>
            </motion.button>
          </div>
        </div>

        {/* Additional Info */}
        <InfoPanel
          variant="info"
          title="Did you know?"
          description="Every ₹1000 you spend on Made in India products contributes approximately ₹180 to India's GDP and supports local employment!"
          icon={<Lightbulb className="w-6 h-6 text-blue-400" />}
        />
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-xl border-t border-gray-800">
        <div className="flex items-center justify-around px-4 py-3">
          <Button
            variant="ghost"
            className="flex flex-col items-center gap-1 text-orange-500"
            onClick={() => onNavigate('home')}
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="text-xs">Shop</span>
          </Button>
          
          <Button
            variant="ghost"
            className="flex flex-col items-center gap-1 text-gray-400"
            onClick={() => onNavigate('finder')}
          >
            <Search className="w-5 h-5" />
            <span className="text-xs">Find</span>
          </Button>
          
          <Button
            variant="ghost"
            className="flex flex-col items-center gap-1 text-gray-400"
            onClick={() => onNavigate('orders')}
          >
            <Package className="w-5 h-5" />
            <span className="text-xs">Orders</span>
          </Button>
          
          <Button
            variant="ghost"
            className="flex flex-col items-center gap-1 text-gray-400"
            onClick={() => onNavigate('rewards')}
          >
            <Gift className="w-5 h-5" />
            <span className="text-xs">Rewards</span>
          </Button>
          
          <Button
            variant="ghost"
            className="flex flex-col items-center gap-1 text-gray-400"
            onClick={() => onNavigate('profile')}
          >
            <User className="w-5 h-5" />
            <span className="text-xs">Profile</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

// Missing Grid icon component
const Grid: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </svg>
);
