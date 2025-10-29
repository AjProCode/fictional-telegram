import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { motion } from 'motion/react';
import { 
  Trophy, Star, Target, Calendar, Flame, Gift, 
  Crown, Award, Medal, Zap, Sparkles, CheckCircle,
  Lock, ChevronRight, TrendingUp, Users
} from 'lucide-react';

// Enhanced level system with 25 levels
export const LEVELS = [
  { level: 1, name: 'Newcomer', minPoints: 0, maxPoints: 199, tier: 'bronze', color: '#ae6a47', icon: Star },
  { level: 2, name: 'Explorer', minPoints: 200, maxPoints: 499, tier: 'bronze', color: '#ae6a47', icon: Target },
  { level: 3, name: 'Shopper', minPoints: 500, maxPoints: 999, tier: 'bronze', color: '#ae6a47', icon: Gift },
  { level: 4, name: 'Regular', minPoints: 1000, maxPoints: 1999, tier: 'bronze', color: '#ae6a47', icon: Calendar },
  { level: 5, name: 'Enthusiast', minPoints: 2000, maxPoints: 3499, tier: 'silver', color: '#d1d1d6', icon: Flame },
  { level: 6, name: 'Collector', minPoints: 3500, maxPoints: 4999, tier: 'silver', color: '#d1d1d6', icon: Trophy },
  { level: 7, name: 'Supporter', minPoints: 5000, maxPoints: 6999, tier: 'gold', color: '#ffcc00', icon: Award },
  { level: 8, name: 'Advocate', minPoints: 7000, maxPoints: 8999, tier: 'gold', color: '#ffcc00', icon: Medal },
  { level: 9, name: 'Expert', minPoints: 9000, maxPoints: 10999, tier: 'gold', color: '#ffcc00', icon: Crown },
  { level: 10, name: 'Master', minPoints: 11000, maxPoints: 14999, tier: 'platinum', color: '#007aff', icon: Zap },
  { level: 11, name: 'Champion', minPoints: 15000, maxPoints: 19999, tier: 'diamond', color: '#bf5af2', icon: Sparkles },
  { level: 12, name: 'Hero', minPoints: 20000, maxPoints: 24999, tier: 'diamond', color: '#bf5af2', icon: Star },
  { level: 13, name: 'Legend', minPoints: 25000, maxPoints: 34999, tier: 'diamond', color: '#bf5af2', icon: Trophy },
  { level: 14, name: 'Elite', minPoints: 35000, maxPoints: 49999, tier: 'emerald', color: '#30d158', icon: Crown },
  { level: 15, name: 'Supreme', minPoints: 50000, maxPoints: 69999, tier: 'emerald', color: '#30d158', icon: Award },
  { level: 16, name: 'Grandmaster', minPoints: 70000, maxPoints: 99999, tier: 'emerald', color: '#30d158', icon: Medal },
  { level: 17, name: 'Titan', minPoints: 100000, maxPoints: 149999, tier: 'ruby', color: '#ff3b30', icon: Flame },
  { level: 18, name: 'Overlord', minPoints: 150000, maxPoints: 199999, tier: 'ruby', color: '#ff3b30', icon: Zap },
  { level: 19, name: 'Deity', minPoints: 200000, maxPoints: 299999, tier: 'ruby', color: '#ff3b30', icon: Crown },
  { level: 20, name: 'Immortal', minPoints: 300000, maxPoints: 499999, tier: 'cosmic', color: '#ff9500', icon: Sparkles },
  { level: 21, name: 'Transcendent', minPoints: 500000, maxPoints: 749999, tier: 'cosmic', color: '#ff9500', icon: Star },
  { level: 22, name: 'Omnipotent', minPoints: 750000, maxPoints: 999999, tier: 'cosmic', color: '#ff9500', icon: Trophy },
  { level: 23, name: 'Universal', minPoints: 1000000, maxPoints: 1499999, tier: 'infinite', color: '#000000', icon: Crown },
  { level: 24, name: 'Eternal', minPoints: 1500000, maxPoints: 2499999, tier: 'infinite', color: '#000000', icon: Flame },
  { level: 25, name: 'Infinite', minPoints: 2500000, maxPoints: Infinity, tier: 'infinite', color: '#000000', icon: Sparkles }
];

export const ACHIEVEMENTS = [
  { 
    id: 'first_order', 
    name: 'First Steps', 
    description: 'Place your first order', 
    icon: Gift, 
    points: 100, 
    rarity: 'common',
    category: 'orders'
  },
  { 
    id: 'early_bird', 
    name: 'Early Bird', 
    description: 'Order before 9 AM', 
    icon: Calendar, 
    points: 50, 
    rarity: 'common',
    category: 'timing'
  },
  { 
    id: 'night_owl', 
    name: 'Night Owl', 
    description: 'Order after 10 PM', 
    icon: Star, 
    points: 50, 
    rarity: 'common',
    category: 'timing'
  },
  { 
    id: 'made_in_india_lover', 
    name: 'Swadeshi Spirit', 
    description: 'Order 10 Made in India products', 
    icon: Award, 
    points: 500, 
    rarity: 'rare',
    category: 'products'
  },
  { 
    id: 'streak_7', 
    name: 'Week Warrior', 
    description: 'Maintain 7-day login streak', 
    icon: Flame, 
    points: 200, 
    rarity: 'uncommon',
    category: 'engagement'
  },
  { 
    id: 'streak_30', 
    name: 'Monthly Master', 
    description: 'Maintain 30-day login streak', 
    icon: Trophy, 
    points: 1000, 
    rarity: 'epic',
    category: 'engagement'
  },
  { 
    id: 'big_spender', 
    name: 'Big Spender', 
    description: 'Spend ₹10,000 in a single order', 
    icon: Crown, 
    points: 1000, 
    rarity: 'epic',
    category: 'spending'
  },
  { 
    id: 'bill_verifier', 
    name: 'Bill Detective', 
    description: 'Upload 50 verified bills', 
    icon: CheckCircle, 
    points: 2000, 
    rarity: 'legendary',
    category: 'bills'
  },
  { 
    id: 'social_butterfly', 
    name: 'Social Butterfly', 
    description: 'Refer 10 friends', 
    icon: Users, 
    points: 5000, 
    rarity: 'legendary',
    category: 'social'
  },
  { 
    id: 'review_master', 
    name: 'Review Master', 
    description: 'Write 100 product reviews', 
    icon: Star, 
    points: 3000, 
    rarity: 'epic',
    category: 'reviews'
  }
];

export const DAILY_CHALLENGES = [
  { 
    id: 'daily_login', 
    name: 'Daily Login', 
    description: 'Login to the app', 
    points: 25, 
    icon: Calendar,
    type: 'login'
  },
  { 
    id: 'order_today', 
    name: 'Order Something', 
    description: 'Place any order today', 
    points: 100, 
    icon: Gift,
    type: 'order'
  },
  { 
    id: 'upload_bill', 
    name: 'Upload a Bill', 
    description: 'Upload any bill from a local vendor', 
    points: 75, 
    icon: Target,
    type: 'bill'
  },
  { 
    id: 'made_in_india', 
    name: 'Support Local', 
    description: 'Order a Made in India product', 
    points: 150, 
    icon: Award,
    type: 'product'
  },
  { 
    id: 'chat_assistant', 
    name: 'Get Help', 
    description: 'Chat with the assistant', 
    points: 50, 
    icon: Sparkles,
    type: 'chat'
  }
];

export const WEEKLY_CHALLENGES = [
  { 
    id: 'week_orders', 
    name: 'Weekly Shopper', 
    description: 'Place 5 orders this week', 
    points: 500, 
    icon: Trophy,
    target: 5,
    type: 'orders'
  },
  { 
    id: 'week_points', 
    name: 'Point Collector', 
    description: 'Earn 1000 points this week', 
    points: 300, 
    icon: Star,
    target: 1000,
    type: 'points'
  },
  { 
    id: 'week_vendors', 
    name: 'Vendor Explorer', 
    description: 'Order from 3 different vendors', 
    points: 400, 
    icon: Medal,
    target: 3,
    type: 'vendors'
  }
];

// Seasonal Events System
export const SEASONAL_EVENTS = [
  {
    id: 'diwali_2024',
    name: 'Diwali Festival of Lights',
    description: 'Celebrate Diwali with special rewards and challenges',
    startDate: new Date('2024-10-01'),
    endDate: new Date('2024-11-15'),
    theme: 'diwali',
    rewards: [
      { tier: 1, pointsRequired: 1000, reward: 'Diwali Special Badge', icon: Sparkles },
      { tier: 2, pointsRequired: 2500, reward: 'Festival Crown', icon: Crown },
      { tier: 3, pointsRequired: 5000, reward: 'Light Bearer Title', icon: Flame },
    ],
    challenges: [
      { id: 'diwali_sweets', name: 'Sweet Tooth', description: 'Order 10 traditional sweets', points: 500, icon: Gift },
      { id: 'diwali_decor', name: 'Decorator', description: 'Buy home decoration items', points: 300, icon: Sparkles },
      { id: 'diwali_gifts', name: 'Gift Giver', description: 'Send 5 gifts to friends', points: 750, icon: Users },
    ],
    specialMultiplier: 2.0
  },
  {
    id: 'independence_day',
    name: 'Independence Day Special',
    description: 'Celebrate Indian Independence with Swadeshi products',
    startDate: new Date('2024-08-10'),
    endDate: new Date('2024-08-20'),
    theme: 'tricolor',
    rewards: [
      { tier: 1, pointsRequired: 500, reward: 'Patriot Badge', icon: Award },
      { tier: 2, pointsRequired: 1500, reward: 'Freedom Fighter', icon: Medal },
    ],
    challenges: [
      { id: 'made_in_india_week', name: 'Swadeshi Warrior', description: 'Buy only Made in India products', points: 1000, icon: Trophy },
    ],
    specialMultiplier: 3.0
  }
];

// Advanced Achievement Categories
export const ACHIEVEMENT_CATEGORIES = [
  { id: 'orders', name: 'Shopping', icon: Gift, color: '#007aff' },
  { id: 'social', name: 'Social', icon: Users, color: '#30d158' },
  { id: 'engagement', name: 'Engagement', icon: Flame, color: '#ff9500' },
  { id: 'spending', name: 'Spending', icon: Crown, color: '#bf5af2' },
  { id: 'reviews', name: 'Reviews', icon: Star, color: '#ffcc00' },
  { id: 'bills', name: 'Bills', icon: CheckCircle, color: '#ff3b30' },
  { id: 'seasonal', name: 'Seasonal', icon: Sparkles, color: '#ff69b4' },
  { id: 'exploration', name: 'Exploration', icon: Target, color: '#20b2aa' },
  { id: 'loyalty', name: 'Loyalty', icon: Award, color: '#daa520' },
  { id: 'special', name: 'Special', icon: Zap, color: '#9370db' }
];

// Elite Challenges for High-Level Users
export const ELITE_CHALLENGES = [
  {
    id: 'month_titan',
    name: 'Monthly Titan',
    description: 'Earn 10,000 points in a month',
    points: 2000,
    icon: Crown,
    difficulty: 'legendary',
    requirement: { type: 'monthly_points', target: 10000 }
  },
  {
    id: 'vendor_master',
    name: 'Vendor Master',
    description: 'Order from all 8 vendors in a week',
    points: 1500,
    icon: Trophy,
    difficulty: 'epic',
    requirement: { type: 'vendor_variety', target: 8 }
  },
  {
    id: 'community_leader',
    name: 'Community Leader',
    description: 'Get 100 helpful votes on reviews',
    points: 3000,
    icon: Users,
    difficulty: 'legendary',
    requirement: { type: 'helpful_votes', target: 100 }
  }
];

// Streak Multipliers and Bonuses
export const STREAK_BONUSES = [
  { days: 3, multiplier: 1.1, title: 'Warm Up' },
  { days: 7, multiplier: 1.2, title: 'Getting Started' },
  { days: 14, multiplier: 1.3, title: 'Building Momentum' },
  { days: 30, multiplier: 1.5, title: 'Dedicated User' },
  { days: 60, multiplier: 1.7, title: 'Power User' },
  { days: 100, multiplier: 2.0, title: 'Streak Master' },
  { days: 365, multiplier: 3.0, title: 'Legend of Streaks' }
];

// Social Features
export const SOCIAL_ACHIEVEMENTS = [
  {
    id: 'first_friend',
    name: 'Making Friends',
    description: 'Add your first friend',
    points: 100,
    icon: Users,
    category: 'social'
  },
  {
    id: 'popular_reviewer',
    name: 'Popular Reviewer',
    description: 'Get 50 likes on your reviews',
    points: 500,
    icon: Star,
    category: 'social'
  },
  {
    id: 'gift_sender',
    name: 'Generous Soul',
    description: 'Send gifts worth ₹5000',
    points: 1000,
    icon: Gift,
    category: 'social'
  }
];

export function getCurrentLevel(points: number) {
  return LEVELS.find(level => points >= level.minPoints && points <= level.maxPoints) || LEVELS[0];
}

export function getNextLevel(points: number) {
  const currentLevel = getCurrentLevel(points);
  return LEVELS.find(level => level.level === currentLevel.level + 1);
}

export function getLevelProgress(points: number) {
  const currentLevel = getCurrentLevel(points);
  const nextLevel = getNextLevel(points);
  
  if (!nextLevel) return 100; // Max level reached
  
  const progressInLevel = points - currentLevel.minPoints;
  const totalLevelRange = nextLevel.minPoints - currentLevel.minPoints;
  
  return (progressInLevel / totalLevelRange) * 100;
}

export function getTierMultiplier(tier: string): number {
  switch (tier) {
    case 'silver': return 1.2;
    case 'gold': return 1.5;
    case 'platinum': return 2.0;
    case 'diamond': return 2.5;
    case 'emerald': return 3.0;
    case 'ruby': return 3.5;
    case 'cosmic': return 4.0;
    case 'infinite': return 5.0;
    default: return 1.0;
  }
}

interface GamificationSystemProps {
  user: {
    id: string;
    name: string;
    points: number;
    pointsLifetime: number;
    streakDays: number;
    achievements?: string[];
    completedChallenges?: string[];
    weeklyProgress?: Record<string, number>;
  };
  onUpdateUser: (updates: any) => void;
  onNavigate: (screen: string) => void;
}

export function GamificationSystem({ user, onUpdateUser, onNavigate }: GamificationSystemProps) {
  const [selectedTab, setSelectedTab] = useState<'level' | 'achievements' | 'challenges'>('level');
  const [completedDaily, setCompletedDaily] = useState<string[]>(user.completedChallenges || []);
  
  const currentLevel = getCurrentLevel(user.pointsLifetime);
  const nextLevel = getNextLevel(user.pointsLifetime);
  const progress = getLevelProgress(user.pointsLifetime);
  const multiplier = getTierMultiplier(currentLevel.tier);
  
  const userAchievements = user.achievements || [];
  const unlockedAchievements = ACHIEVEMENTS.filter(achievement => 
    userAchievements.includes(achievement.id)
  );
  const lockedAchievements = ACHIEVEMENTS.filter(achievement => 
    !userAchievements.includes(achievement.id)
  );

  const LevelIcon = currentLevel.icon;
  
  return (
    <div className="space-y-6">
      {/* Level Progress Card */}
      <Card className="p-6 apple-card">
        <div className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="mx-auto w-20 h-20 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${currentLevel.color}20`, border: `2px solid ${currentLevel.color}` }}
          >
            <LevelIcon className="w-10 h-10" style={{ color: currentLevel.color }} />
          </motion.div>
          
          <div>
            <h2 className="text-2xl font-bold">{currentLevel.name}</h2>
            <p className="text-muted-foreground">Level {currentLevel.level}</p>
            <Badge 
              className="mt-2" 
              style={{ backgroundColor: currentLevel.color, color: 'white' }}
            >
              {currentLevel.tier.toUpperCase()} TIER
            </Badge>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>{user.pointsLifetime.toLocaleString()} Points</span>
              {nextLevel && <span>{nextLevel.minPoints.toLocaleString()} Points</span>}
            </div>
            <Progress value={progress} className="h-3" />
            {nextLevel && (
              <p className="text-sm text-muted-foreground">
                {(nextLevel.minPoints - user.pointsLifetime).toLocaleString()} points to {nextLevel.name}
              </p>
            )}
          </div>
          
          <div className="grid grid-cols-3 gap-4 pt-4 border-t">
            <div className="text-center">
              <p className="text-2xl font-bold text-apple-blue">{multiplier}x</p>
              <p className="text-sm text-muted-foreground">Points Multiplier</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-apple-orange">{user.streakDays}</p>
              <p className="text-sm text-muted-foreground">Day Streak</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-apple-green">{unlockedAchievements.length}</p>
              <p className="text-sm text-muted-foreground">Achievements</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-secondary/20 p-1 rounded-lg">
        {[
          { id: 'level', label: 'Levels', icon: Trophy },
          { id: 'achievements', label: 'Achievements', icon: Award },
          { id: 'challenges', label: 'Challenges', icon: Target }
        ].map(tab => {
          const TabIcon = tab.icon;
          return (
            <Button
              key={tab.id}
              variant={selectedTab === tab.id ? 'default' : 'ghost'}
              className="flex-1"
              onClick={() => setSelectedTab(tab.id as any)}
            >
              <TabIcon className="w-4 h-4 mr-2" />
              {tab.label}
            </Button>
          );
        })}
      </div>

      {/* Content based on selected tab */}
      {selectedTab === 'level' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold">Level Progression</h3>
          <div className="grid gap-3">
            {LEVELS.map((level, index) => {
              const isUnlocked = user.pointsLifetime >= level.minPoints;
              const isCurrent = level.level === currentLevel.level;
              const LevelIcon = level.icon;
              
              return (
                <motion.div
                  key={level.level}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className={`p-4 ${isCurrent ? 'ring-2 ring-apple-blue' : ''} ${!isUnlocked ? 'opacity-50' : ''}`}>
                    <div className="flex items-center space-x-4">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ 
                          backgroundColor: `${level.color}20`, 
                          border: `2px solid ${level.color}` 
                        }}
                      >
                        {isUnlocked ? (
                          <LevelIcon className="w-6 h-6" style={{ color: level.color }} />
                        ) : (
                          <Lock className="w-6 h-6 text-muted-foreground" />
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-bold">{level.name}</h4>
                          <Badge 
                            size="sm" 
                            style={{ 
                              backgroundColor: isUnlocked ? level.color : '#666',
                              color: 'white' 
                            }}
                          >
                            Level {level.level}
                          </Badge>
                          {isCurrent && (
                            <Badge variant="outline" className="text-apple-blue border-apple-blue">
                              Current
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {level.minPoints.toLocaleString()} - {level.maxPoints === Infinity ? '∞' : level.maxPoints.toLocaleString()} points
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {getTierMultiplier(level.tier)}x points multiplier
                        </p>
                      </div>
                      
                      {isUnlocked && <CheckCircle className="w-5 h-5 text-apple-green" />}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {selectedTab === 'achievements' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold">Achievements</h3>
            <Badge variant="outline">
              {unlockedAchievements.length} / {ACHIEVEMENTS.length}
            </Badge>
          </div>
          
          {/* Unlocked Achievements */}
          {unlockedAchievements.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-semibold text-apple-green">Unlocked</h4>
              {unlockedAchievements.map((achievement, index) => {
                const AchievementIcon = achievement.icon;
                return (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="p-4 bg-gradient-to-r from-apple-green/10 to-transparent border-apple-green/30">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-full bg-apple-green/20 flex items-center justify-center">
                          <AchievementIcon className="w-6 h-6 text-apple-green" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold">{achievement.name}</h4>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                          <Badge size="sm" className="mt-1 bg-apple-green text-white">
                            +{achievement.points} points
                          </Badge>
                        </div>
                        <CheckCircle className="w-5 h-5 text-apple-green" />
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
          
          {/* Locked Achievements */}
          {lockedAchievements.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-semibold text-muted-foreground">Locked</h4>
              {lockedAchievements.map((achievement, index) => {
                const AchievementIcon = achievement.icon;
                return (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="p-4 opacity-75">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-full bg-secondary/50 flex items-center justify-center">
                          <Lock className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-muted-foreground">{achievement.name}</h4>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                          <Badge size="sm" variant="secondary" className="mt-1">
                            +{achievement.points} points
                          </Badge>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {selectedTab === 'challenges' && (
        <div className="space-y-6">
          {/* Daily Challenges */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold">Daily Challenges</h4>
              <Badge variant="outline" className="text-apple-orange border-apple-orange">
                Resets in 8h
              </Badge>
            </div>
            
            {DAILY_CHALLENGES.map((challenge, index) => {
              const ChallengeIcon = challenge.icon;
              const isCompleted = completedDaily.includes(challenge.id);
              
              return (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`p-4 ${isCompleted ? 'bg-apple-green/10 border-apple-green/30' : ''}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isCompleted ? 'bg-apple-green/20' : 'bg-secondary/50'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle className="w-5 h-5 text-apple-green" />
                        ) : (
                          <ChallengeIcon className="w-5 h-5 text-muted-foreground" />
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <h5 className="font-semibold">{challenge.name}</h5>
                        <p className="text-sm text-muted-foreground">{challenge.description}</p>
                      </div>
                      
                      <Badge className={isCompleted ? 'bg-apple-green text-white' : 'bg-apple-orange text-white'}>
                        +{challenge.points}
                      </Badge>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Weekly Challenges */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold">Weekly Challenges</h4>
              <Badge variant="outline" className="text-apple-blue border-apple-blue">
                5 days left
              </Badge>
            </div>
            
            {WEEKLY_CHALLENGES.map((challenge, index) => {
              const ChallengeIcon = challenge.icon;
              const progress = user.weeklyProgress?.[challenge.id] || 0;
              const isCompleted = progress >= challenge.target;
              const progressPercent = Math.min((progress / challenge.target) * 100, 100);
              
              return (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`p-4 ${isCompleted ? 'bg-apple-blue/10 border-apple-blue/30' : ''}`}>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          isCompleted ? 'bg-apple-blue/20' : 'bg-secondary/50'
                        }`}>
                          {isCompleted ? (
                            <CheckCircle className="w-5 h-5 text-apple-blue" />
                          ) : (
                            <ChallengeIcon className="w-5 h-5 text-muted-foreground" />
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <h5 className="font-semibold">{challenge.name}</h5>
                          <p className="text-sm text-muted-foreground">{challenge.description}</p>
                        </div>
                        
                        <Badge className={isCompleted ? 'bg-apple-blue text-white' : 'bg-apple-purple text-white'}>
                          +{challenge.points}
                        </Badge>
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{progress} / {challenge.target}</span>
                        </div>
                        <Progress value={progressPercent} className="h-2" />
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}