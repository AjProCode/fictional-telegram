import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gift, Crown, Star, Sparkles, Diamond, Trophy, Award, 
  Zap, Heart, Target, Calendar, Clock, ShoppingBag,
  MapPin, Users, Share2, ChevronRight, ArrowUp, Flame,
  Coins, CreditCard, Percent, TrendingUp, Eye, Lock,
  CheckCircle, AlertCircle, Info, Lightbulb, Rocket,
  Gem, Medal, PartyPopper, Coffee, Truck, Shield
} from 'lucide-react';
import { User as UserType } from '../App';
import { getCurrentLevel, getTierMultiplier, SEASONAL_EVENTS } from './GameificationSystem';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface RewardsHubProps {
  user: UserType;
  onNavigate: (screen: string) => void;
  onRedeemReward: (rewardId: string, pointsCost: number) => void;
}

// Tier Benefits
const tierBenefits = {
  bronze: [
    { icon: Gift, title: '1x Points', description: 'Earn standard points on all purchases' },
    { icon: Truck, title: 'Standard Delivery', description: 'Free delivery on orders above ₹500' },
    { icon: Coffee, title: 'Welcome Bonus', description: '100 points on first order' }
  ],
  silver: [
    { icon: Star, title: '1.2x Points', description: '20% bonus points on all purchases' },
    { icon: Truck, title: 'Priority Delivery', description: 'Free delivery on orders above ₹300' },
    { icon: Percent, title: 'Monthly Coupon', description: '₹50 off coupon every month' },
    { icon: Eye, title: 'Early Access', description: 'Preview new products before others' }
  ],
  gold: [
    { icon: Crown, title: '1.5x Points', description: '50% bonus points on all purchases' },
    { icon: Zap, title: 'Express Delivery', description: 'Free express delivery on all orders' },
    { icon: Gift, title: 'Birthday Special', description: 'Special discounts on your birthday' },
    { icon: Users, title: 'VIP Support', description: 'Dedicated customer support line' },
    { icon: Calendar, title: 'Exclusive Events', description: 'Access to member-only events' }
  ],
  platinum: [
    { icon: Diamond, title: '2x Points', description: 'Double points on all purchases' },
    { icon: Rocket, title: 'Same Day Delivery', description: 'Free same-day delivery available' },
    { icon: Award, title: 'Personalized Offers', description: 'AI-curated deals just for you' },
    { icon: Shield, title: 'Purchase Protection', description: 'Extended warranty on all products' },
    { icon: Sparkles, title: 'Concierge Service', description: 'Personal shopping assistant' }
  ],
  diamond: [
    { icon: Gem, title: '2.5x Points', description: 'Massive point multiplier' },
    { icon: Trophy, title: 'Instant Delivery', description: 'Products delivered within hours' },
    { icon: Crown, title: 'Exclusive Products', description: 'Access to limited edition items' },
    { icon: PartyPopper, title: 'Annual Gala', description: 'Invitation to exclusive annual event' },
    { icon: Heart, title: 'Charity Match', description: 'We donate ₹1 for every ₹100 you spend' }
  ]
};

// Available Rewards
const availableRewards = [
  {
    id: 'voucher_50',
    title: '₹50 Shopping Voucher',
    description: 'Use on any purchase above ₹200',
    pointsCost: 500,
    category: 'vouchers',
    icon: CreditCard,
    color: '#007aff',
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    popularity: 95,
    savings: 50
  },
  {
    id: 'voucher_100',
    title: '₹100 Shopping Voucher',
    description: 'Use on any purchase above ₹500',
    pointsCost: 1000,
    category: 'vouchers',
    icon: CreditCard,
    color: '#30d158',
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    popularity: 88,
    savings: 100
  },
  {
    id: 'free_delivery',
    title: 'Free Express Delivery',
    description: 'One-time free express delivery',
    pointsCost: 200,
    category: 'delivery',
    icon: Truck,
    color: '#ff9500',
    validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    popularity: 76,
    savings: 99
  },
  {
    id: 'mystery_box',
    title: 'Mystery Gift Box',
    description: 'Surprise box worth ₹500-1000',
    pointsCost: 1500,
    category: 'gifts',
    icon: Gift,
    color: '#bf5af2',
    validUntil: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
    popularity: 92,
    savings: 750,
    isLimited: true,
    remaining: 15
  },
  {
    id: 'premium_month',
    title: '1 Month Premium Access',
    description: 'Unlock premium features for 30 days',
    pointsCost: 2500,
    category: 'premium',
    icon: Crown,
    color: '#ffcc00',
    validUntil: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    popularity: 65,
    savings: 299,
    isExclusive: true
  },
  {
    id: 'artisan_meet',
    title: 'Meet the Artisan Experience',
    description: 'Virtual session with local craftsmen',
    pointsCost: 3000,
    category: 'experiences',
    icon: Users,
    color: '#ff3b30',
    validUntil: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
    popularity: 45,
    savings: 500,
    isExclusive: true,
    isLimited: true,
    remaining: 8
  }
];

// Exclusive Offers
const exclusiveOffers = [
  {
    id: 'tier_upgrade',
    title: 'Tier Upgrade Boost',
    description: 'Get 50% more points toward your next tier for 7 days',
    discount: 0,
    validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    category: 'tier',
    isPersonalized: true
  },
  {
    id: 'category_bonus',
    title: 'Spices Specialist',
    description: '3x points on all spice purchases this week',
    discount: 0,
    validUntil: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    category: 'spices',
    isPersonalized: true
  },
  {
    id: 'bulk_discount',
    title: 'Bulk Buyer Bonus',
    description: '25% off on orders above ₹2000',
    discount: 25,
    validUntil: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    category: 'bulk',
    isPersonalized: true
  }
];

export function RewardsHub({ user, onNavigate, onRedeemReward }: RewardsHubProps) {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'redeem' | 'history' | 'exclusive'>('overview');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'vouchers' | 'delivery' | 'gifts' | 'premium' | 'experiences'>('all');

  const currentLevel = getCurrentLevel(user.pointsLifetime);
  const multiplier = getTierMultiplier(user.pointsTier);
  const nextTierPoints = getNextTierPoints(user.pointsTier);
  const progressToNextTier = nextTierPoints ? ((user.pointsLifetime % nextTierPoints) / nextTierPoints) * 100 : 100;

  function getNextTierPoints(tier: string): number | null {
    const tierProgression = { bronze: 2000, silver: 5000, gold: 11000, platinum: 20000, diamond: 35000 };
    const tiers = Object.keys(tierProgression);
    const currentIndex = tiers.indexOf(tier);
    return currentIndex < tiers.length - 1 ? tierProgression[tiers[currentIndex + 1] as keyof typeof tierProgression] : null;
  }

  const filteredRewards = selectedCategory === 'all' 
    ? availableRewards 
    : availableRewards.filter(reward => reward.category === selectedCategory);

  const canAfford = (pointsCost: number) => user.points >= pointsCost;

  const formatTimeLeft = (date: Date) => {
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h left`;
    if (hours > 0) return `${hours}h left`;
    return 'Expires soon';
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
            <h1 className="text-2xl font-bold gradient-text">🏆 Rewards Hub</h1>
            <Button variant="outline" onClick={() => onNavigate('profile')}>
              <ArrowUp className="w-4 h-4 mr-2" />
              Profile
            </Button>
          </div>

          {/* Current Status */}
          <Card className="p-4 bg-gradient-to-r from-apple-blue/10 to-apple-purple/10 border-apple-blue/20">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 rounded-full bg-gradient-to-r from-apple-blue to-apple-purple flex items-center justify-center"
                >
                  <currentLevel.icon className="w-6 h-6 text-white" />
                </motion.div>
                <div>
                  <h3 className="font-bold">{currentLevel.name}</h3>
                  <p className="text-sm text-muted-foreground">Level {currentLevel.level}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-apple-blue">{user.points.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Available Points</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{multiplier}x Points Multiplier</span>
                <span className="text-apple-green">Active</span>
              </div>
              {nextTierPoints && (
                <>
                  <Progress value={progressToNextTier} className="h-2" />
                  <p className="text-xs text-muted-foreground text-center">
                    {nextTierPoints - (user.pointsLifetime % nextTierPoints)} points to next tier
                  </p>
                </>
              )}
            </div>
          </Card>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="px-4 pb-20">
        <Tabs value={selectedTab} onValueChange={(value) => setSelectedTab(value as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="overview">
              <Trophy className="w-4 h-4 mr-1" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="redeem">
              <Gift className="w-4 h-4 mr-1" />
              Redeem
            </TabsTrigger>
            <TabsTrigger value="exclusive">
              <Crown className="w-4 h-4 mr-1" />
              Exclusive
            </TabsTrigger>
            <TabsTrigger value="history">
              <Clock className="w-4 h-4 mr-1" />
              History
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Tier Benefits */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Crown className="w-5 h-5 mr-2 text-apple-yellow" />
                  Your {user.pointsTier.charAt(0).toUpperCase() + user.pointsTier.slice(1)} Benefits
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {tierBenefits[user.pointsTier as keyof typeof tierBenefits]?.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center space-x-4 p-3 rounded-lg bg-apple-green/10 border border-apple-green/20"
                    >
                      <div className="w-10 h-10 rounded-full bg-apple-green/20 flex items-center justify-center">
                        <benefit.icon className="w-5 h-5 text-apple-green" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{benefit.title}</h4>
                        <p className="text-sm text-muted-foreground">{benefit.description}</p>
                      </div>
                      <CheckCircle className="w-5 h-5 text-apple-green" />
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4 text-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-12 h-12 mx-auto mb-3 rounded-full bg-apple-blue/20 flex items-center justify-center"
                >
                  <TrendingUp className="w-6 h-6 text-apple-blue" />
                </motion.div>
                <h3 className="text-lg font-bold">{user.pointsLifetime.toLocaleString()}</h3>
                <p className="text-sm text-muted-foreground">Lifetime Points</p>
              </Card>

              <Card className="p-4 text-center">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 mx-auto mb-3 rounded-full bg-apple-orange/20 flex items-center justify-center"
                >
                  <Medal className="w-6 h-6 text-apple-orange" />
                </motion.div>
                <h3 className="text-lg font-bold">{user.achievements?.length || 0}</h3>
                <p className="text-sm text-muted-foreground">Achievements</p>
              </Card>
            </div>

            {/* Next Tier Preview */}
            {nextTierPoints && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Next Tier Preview</span>
                    <Badge className="bg-apple-purple text-white">Coming Soon</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Unlock these amazing benefits when you reach the next tier:
                    </p>
                    {tierBenefits[Object.keys(tierBenefits)[Object.keys(tierBenefits).indexOf(user.pointsTier) + 1] as keyof typeof tierBenefits]?.slice(0, 2).map((benefit, index) => (
                      <div key={index} className="flex items-center space-x-3 opacity-75">
                        <benefit.icon className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">{benefit.title}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Redeem Tab */}
          <TabsContent value="redeem" className="space-y-6">
            {/* Category Filter */}
            <ScrollArea orientation="horizontal" className="w-full whitespace-nowrap">
              <div className="flex space-x-2 pb-4">
                {[
                  { id: 'all', label: 'All', icon: Gift },
                  { id: 'vouchers', label: 'Vouchers', icon: CreditCard },
                  { id: 'delivery', label: 'Delivery', icon: Truck },
                  { id: 'gifts', label: 'Gifts', icon: Gift },
                  { id: 'premium', label: 'Premium', icon: Crown },
                  { id: 'experiences', label: 'Experiences', icon: Users }
                ].map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.id as any)}
                    className="whitespace-nowrap"
                  >
                    <category.icon className="w-4 h-4 mr-1" />
                    {category.label}
                  </Button>
                ))}
              </div>
            </ScrollArea>

            {/* Rewards Grid */}
            <div className="grid gap-4">
              {filteredRewards.map((reward, index) => (
                <motion.div
                  key={reward.id}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`overflow-hidden hover-lift ${!canAfford(reward.pointsCost) ? 'opacity-75' : ''}`}>
                    <div className="relative">
                      {/* Badges */}
                      <div className="absolute top-3 left-3 flex flex-col space-y-1 z-10">
                        {reward.isLimited && (
                          <Badge className="bg-apple-red text-white text-xs">
                            Limited • {reward.remaining} left
                          </Badge>
                        )}
                        {reward.isExclusive && (
                          <Badge className="bg-apple-purple text-white text-xs">
                            <Crown className="w-3 h-3 mr-1" />
                            Exclusive
                          </Badge>
                        )}
                        {reward.popularity > 80 && (
                          <Badge className="bg-apple-orange text-white text-xs">
                            🔥 Popular
                          </Badge>
                        )}
                      </div>

                      {/* Points Cost */}
                      <div className="absolute top-3 right-3 z-10">
                        <div className="bg-black/60 text-white px-2 py-1 rounded-full text-xs font-bold">
                          {reward.pointsCost.toLocaleString()} pts
                        </div>
                      </div>

                      {/* Background */}
                      <div 
                        className="h-24 bg-gradient-to-r opacity-20"
                        style={{ backgroundColor: reward.color }}
                      />

                      {/* Content */}
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-4">
                          <div 
                            className="w-12 h-12 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: `${reward.color}20` }}
                          >
                            <reward.icon className="w-6 h-6" style={{ color: reward.color }} />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold">{reward.title}</h4>
                            <p className="text-sm text-muted-foreground mb-2">{reward.description}</p>
                            
                            {/* Details */}
                            <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                              <span>Saves ₹{reward.savings}</span>
                              <span>{formatTimeLeft(reward.validUntil)}</span>
                            </div>

                            {/* Popularity */}
                            <div className="mb-3">
                              <div className="flex justify-between text-xs mb-1">
                                <span>Popularity</span>
                                <span>{reward.popularity}%</span>
                              </div>
                              <Progress value={reward.popularity} className="h-1" />
                            </div>

                            {/* Action */}
                            <Button
                              size="sm"
                              disabled={!canAfford(reward.pointsCost)}
                              onClick={() => onRedeemReward(reward.id, reward.pointsCost)}
                              className="w-full"
                              style={{ backgroundColor: canAfford(reward.pointsCost) ? reward.color : undefined }}
                            >
                              {canAfford(reward.pointsCost) ? (
                                <>
                                  <Gift className="w-4 h-4 mr-1" />
                                  Redeem Now
                                </>
                              ) : (
                                <>
                                  <Lock className="w-4 h-4 mr-1" />
                                  Need {(reward.pointsCost - user.points).toLocaleString()} more pts
                                </>
                              )}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Exclusive Tab */}
          <TabsContent value="exclusive" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Sparkles className="w-5 h-5 mr-2 text-apple-purple" />
                  Personalized Offers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {exclusiveOffers.map((offer, index) => (
                    <motion.div
                      key={offer.id}
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 rounded-lg bg-gradient-to-r from-apple-purple/10 to-apple-blue/10 border border-apple-purple/20"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-bold">{offer.title}</h4>
                            <Badge className="bg-apple-purple text-white text-xs">
                              For You
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{offer.description}</p>
                          <p className="text-xs text-muted-foreground">
                            Valid until {formatTimeLeft(offer.validUntil)}
                          </p>
                        </div>
                        <Button size="sm" className="bg-apple-purple text-white">
                          <Zap className="w-4 h-4 mr-1" />
                          Activate
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* VIP Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Crown className="w-5 h-5 mr-2 text-apple-yellow" />
                  VIP Member Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-6">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-apple-yellow to-apple-orange flex items-center justify-center"
                  >
                    <Crown className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-lg font-bold mb-2">Unlock VIP Access</h3>
                  <p className="text-muted-foreground mb-4">
                    Get exclusive rewards, early access to sales, and personalized experiences
                  </p>
                  <Button className="bg-gradient-to-r from-apple-yellow to-apple-orange text-white">
                    <Rocket className="w-4 h-4 mr-2" />
                    Upgrade to VIP
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <div className="text-center py-8">
              <Clock className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-bold mb-2">Redemption History</h3>
              <p className="text-muted-foreground">Your reward redemption history will appear here</p>
            </div>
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
            { icon: Trophy, label: 'Overview', active: selectedTab === 'overview' },
            { icon: Gift, label: 'Redeem', active: selectedTab === 'redeem' },
            { icon: Crown, label: 'Exclusive', active: selectedTab === 'exclusive' },
            { icon: Clock, label: 'History', active: selectedTab === 'history' },
            { icon: ArrowUp, label: 'Back', onClick: () => onNavigate('home') }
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