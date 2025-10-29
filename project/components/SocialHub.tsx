import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Avatar } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, Heart, Share2, MessageCircle, Star, Gift, Crown,
  Camera, Send, Search, Filter, TrendingUp, Award, Trophy,
  ThumbsUp, ThumbsDown, Bookmark, Flag, MoreHorizontal,
  UserPlus, UserCheck, Coffee, ShoppingBag, Zap, Target,
  MapPin, Clock, Eye, ArrowUpRight, Sparkles, Flame,
  Medal, ChevronRight, Bell, Settings
} from 'lucide-react';
import { User as UserType } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SocialHubProps {
  user: UserType;
  onNavigate: (screen: string) => void;
}

// Sample social data
const socialPosts = [
  {
    id: '1',
    user: {
      id: 'user1',
      name: 'Priya Sharma',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b9b58523?w=100&h=100&fit=crop&crop=face',
      level: 12,
      tier: 'gold',
      verified: true,
      location: 'Mumbai'
    },
    type: 'review',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    content: {
      text: 'Just tried the organic turmeric from Maharaja Spice House! The quality is incredible - you can really taste the difference. Supporting local farmers feels so good! 🌟',
      images: ['https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400'],
      product: {
        id: 'turmeric_1',
        name: 'Organic Turmeric Powder',
        vendor: 'Maharaja Spice House',
        rating: 5
      }
    },
    engagement: {
      likes: 47,
      comments: 12,
      shares: 8,
      helpful: 23
    },
    tags: ['organic', 'spices', 'local', 'quality'],
    isLiked: false,
    isBookmarked: true
  },
  {
    id: '2',
    user: {
      id: 'user2',
      name: 'Arjun Patel',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      level: 8,
      tier: 'silver',
      verified: false,
      location: 'Delhi'
    },
    type: 'achievement',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    content: {
      text: 'Just unlocked the "Swadeshi Spirit" achievement! 🏆 Ordered 10+ Made in India products this month. Every purchase counts towards supporting our local economy!',
      achievement: {
        id: 'made_in_india_lover',
        name: 'Swadeshi Spirit',
        icon: Award,
        points: 500
      }
    },
    engagement: {
      likes: 89,
      comments: 25,
      shares: 15,
      helpful: 0
    },
    tags: ['achievement', 'madeindia', 'swadeshi', 'milestone'],
    isLiked: true,
    isBookmarked: false
  },
  {
    id: '3',
    user: {
      id: 'user3',
      name: 'Meera Singh',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      level: 15,
      tier: 'platinum',
      verified: true,
      location: 'Bangalore'
    },
    type: 'tip',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    content: {
      text: 'Pro tip: Order spices in small quantities to maintain freshness! I learned this from my grandmother and it makes such a difference. Also, store them in airtight containers away from sunlight. 💡',
      images: ['https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400']
    },
    engagement: {
      likes: 156,
      comments: 43,
      shares: 32,
      helpful: 87
    },
    tags: ['tips', 'spices', 'storage', 'grandma'],
    isLiked: false,
    isBookmarked: true
  }
];

const trendingTopics = [
  { tag: 'organic', count: 2847, trend: '+15%' },
  { tag: 'madeindia', count: 1923, trend: '+28%' },
  { tag: 'handloom', count: 1456, trend: '+12%' },
  { tag: 'sustainable', count: 1234, trend: '+35%' },
  { tag: 'pottery', count: 987, trend: '+8%' }
];

const leaderboard = [
  {
    rank: 1,
    user: {
      name: 'Rajesh Kumar',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      level: 18,
      tier: 'ruby'
    },
    points: 45680,
    weeklyGain: 2340
  },
  {
    rank: 2,
    user: {
      name: 'Sunita Devi',
      avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=100&h=100&fit=crop&crop=face',
      level: 16,
      tier: 'emerald'
    },
    points: 42150,
    weeklyGain: 1890
  },
  {
    rank: 3,
    user: {
      name: 'Vikram Singh',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      level: 15,
      tier: 'platinum'
    },
    points: 38920,
    weeklyGain: 1650
  }
];

const friendSuggestions = [
  {
    id: 'friend1',
    name: 'Kavya Reddy',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b9b58523?w=100&h=100&fit=crop&crop=face',
    mutualFriends: 5,
    level: 10,
    tier: 'gold',
    similarInterests: ['organic', 'handloom', 'pottery']
  },
  {
    id: 'friend2',
    name: 'Rohit Sharma',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    mutualFriends: 3,
    level: 8,
    tier: 'silver',
    similarInterests: ['spices', 'madeindia']
  }
];

export function SocialHub({ user, onNavigate }: SocialHubProps) {
  const [selectedTab, setSelectedTab] = useState<'feed' | 'discover' | 'friends' | 'profile'>('feed');
  const [newPostContent, setNewPostContent] = useState('');
  const [showNewPost, setShowNewPost] = useState(false);

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const getTierColor = (tier: string) => {
    const colors = {
      bronze: '#ae6a47',
      silver: '#d1d1d6',
      gold: '#ffcc00',
      platinum: '#007aff',
      diamond: '#bf5af2',
      emerald: '#30d158',
      ruby: '#ff3b30'
    };
    return colors[tier as keyof typeof colors] || '#666';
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
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Social Hub</h1>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="icon">
                <Search className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="px-4 pb-20">
        <Tabs value={selectedTab} onValueChange={(value) => setSelectedTab(value as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="feed">
              <MessageCircle className="w-4 h-4 mr-1" />
              Feed
            </TabsTrigger>
            <TabsTrigger value="discover">
              <TrendingUp className="w-4 h-4 mr-1" />
              Discover
            </TabsTrigger>
            <TabsTrigger value="friends">
              <Users className="w-4 h-4 mr-1" />
              Friends
            </TabsTrigger>
            <TabsTrigger value="profile">
              <User className="w-4 h-4 mr-1" />
              Profile
            </TabsTrigger>
          </TabsList>

          {/* Feed Tab */}
          <TabsContent value="feed" className="space-y-6">
            {/* Create Post */}
            <Card className="p-4">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-apple-blue/20 flex items-center justify-center">
                  <span className="font-bold">{user.name.charAt(0)}</span>
                </div>
                <Button
                  variant="outline"
                  className="flex-1 justify-start text-muted-foreground"
                  onClick={() => setShowNewPost(true)}
                >
                  Share your thoughts...
                </Button>
                <Button variant="outline" size="icon">
                  <Camera className="w-4 h-4" />
                </Button>
              </div>

              <AnimatePresence>
                {showNewPost && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <Textarea
                      value={newPostContent}
                      onChange={(e) => setNewPostContent(e.target.value)}
                      placeholder="What's on your mind? Share a tip, review, or achievement!"
                      className="mb-3"
                      rows={3}
                    />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Camera className="w-4 h-4 mr-1" />
                          Photo
                        </Button>
                        <Button variant="outline" size="sm">
                          <Star className="w-4 h-4 mr-1" />
                          Review
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trophy className="w-4 h-4 mr-1" />
                          Achievement
                        </Button>
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setShowNewPost(false)}
                        >
                          Cancel
                        </Button>
                        <Button size="sm">
                          <Send className="w-4 h-4 mr-1" />
                          Post
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>

            {/* Posts Feed */}
            <div className="space-y-4">
              {socialPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden">
                    {/* Post Header */}
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="relative">
                            <ImageWithFallback
                              src={post.user.avatar}
                              alt={post.user.name}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            {post.user.verified && (
                              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-apple-blue rounded-full flex items-center justify-center">
                                <Star className="w-2 h-2 text-white fill-current" />
                              </div>
                            )}
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <h4 className="font-semibold">{post.user.name}</h4>
                              <Badge 
                                size="sm" 
                                style={{ 
                                  backgroundColor: getTierColor(post.user.tier),
                                  color: 'white'
                                }}
                              >
                                L{post.user.level}
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                              <span>{formatTimeAgo(post.timestamp)}</span>
                              <span>•</span>
                              <MapPin className="w-3 h-3" />
                              <span>{post.user.location}</span>
                            </div>
                          </div>
                        </div>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardHeader>

                    {/* Post Content */}
                    <CardContent className="space-y-4">
                      {/* Post Type Badge */}
                      <div className="flex items-center space-x-2">
                        {post.type === 'review' && (
                          <Badge variant="outline" className="text-apple-blue border-apple-blue">
                            <Star className="w-3 h-3 mr-1" />
                            Review
                          </Badge>
                        )}
                        {post.type === 'achievement' && (
                          <Badge variant="outline" className="text-apple-orange border-apple-orange">
                            <Trophy className="w-3 h-3 mr-1" />
                            Achievement
                          </Badge>
                        )}
                        {post.type === 'tip' && (
                          <Badge variant="outline" className="text-apple-green border-apple-green">
                            <Zap className="w-3 h-3 mr-1" />
                            Pro Tip
                          </Badge>
                        )}
                      </div>

                      {/* Text Content */}
                      <p className="text-sm leading-relaxed">{post.content.text}</p>

                      {/* Product Review */}
                      {post.content.product && (
                        <Card className="p-3 bg-muted/50">
                          <div className="flex items-center justify-between">
                            <div>
                              <h5 className="font-semibold text-sm">{post.content.product.name}</h5>
                              <p className="text-xs text-muted-foreground">{post.content.product.vendor}</p>
                            </div>
                            <div className="flex items-center space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-3 h-3 ${
                                    i < post.content.product.rating 
                                      ? 'text-apple-yellow fill-current' 
                                      : 'text-muted-foreground'
                                  }`} 
                                />
                              ))}
                            </div>
                          </div>
                        </Card>
                      )}

                      {/* Achievement */}
                      {post.content.achievement && (
                        <Card className="p-3 bg-gradient-to-r from-apple-orange/10 to-apple-red/10 border-apple-orange/30">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-full bg-apple-orange/20 flex items-center justify-center">
                              <post.content.achievement.icon className="w-5 h-5 text-apple-orange" />
                            </div>
                            <div>
                              <h5 className="font-semibold">{post.content.achievement.name}</h5>
                              <p className="text-sm text-apple-orange">+{post.content.achievement.points} points</p>
                            </div>
                          </div>
                        </Card>
                      )}

                      {/* Images */}
                      {post.content.images && (
                        <div className="grid grid-cols-2 gap-2">
                          {post.content.images.map((image, idx) => (
                            <ImageWithFallback
                              key={idx}
                              src={image}
                              alt="Post image"
                              className="w-full h-40 object-cover rounded-lg"
                            />
                          ))}
                        </div>
                      )}

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Engagement */}
                      <div className="flex items-center justify-between pt-3 border-t">
                        <div className="flex items-center space-x-6">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className={post.isLiked ? 'text-apple-red' : ''}
                          >
                            <Heart className={`w-4 h-4 mr-1 ${post.isLiked ? 'fill-current' : ''}`} />
                            {post.engagement.likes}
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MessageCircle className="w-4 h-4 mr-1" />
                            {post.engagement.comments}
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share2 className="w-4 h-4 mr-1" />
                            {post.engagement.shares}
                          </Button>
                          {post.type === 'review' || post.type === 'tip' ? (
                            <Button variant="ghost" size="sm">
                              <ThumbsUp className="w-4 h-4 mr-1" />
                              {post.engagement.helpful}
                            </Button>
                          ) : null}
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          className={post.isBookmarked ? 'text-apple-blue' : ''}
                        >
                          <Bookmark className={`w-4 h-4 ${post.isBookmarked ? 'fill-current' : ''}`} />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Discover Tab */}
          <TabsContent value="discover" className="space-y-6">
            {/* Trending Topics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Flame className="w-5 h-5 mr-2 text-apple-orange" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {trendingTopics.map((topic, index) => (
                    <motion.div
                      key={topic.tag}
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                    >
                      <div>
                        <h4 className="font-semibold">#{topic.tag}</h4>
                        <p className="text-sm text-muted-foreground">{topic.count.toLocaleString()} posts</p>
                      </div>
                      <Badge className="bg-apple-green text-white">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {topic.trend}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Weekly Leaderboard */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Trophy className="w-5 h-5 mr-2 text-apple-yellow" />
                    Weekly Leaderboard
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leaderboard.map((entry, index) => (
                    <motion.div
                      key={entry.rank}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center space-x-4 p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                    >
                      <div className="w-8 h-8 flex items-center justify-center">
                        {entry.rank <= 3 ? (
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                            entry.rank === 1 ? 'bg-apple-yellow' :
                            entry.rank === 2 ? 'bg-apple-gray-3' :
                            'bg-apple-orange'
                          }`}>
                            {entry.rank}
                          </div>
                        ) : (
                          <span className="text-sm font-bold text-muted-foreground">#{entry.rank}</span>
                        )}
                      </div>
                      
                      <ImageWithFallback
                        src={entry.user.avatar}
                        alt={entry.user.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-semibold">{entry.user.name}</h4>
                          <Badge 
                            size="sm" 
                            style={{ 
                              backgroundColor: getTierColor(entry.user.tier),
                              color: 'white'
                            }}
                          >
                            L{entry.user.level}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {entry.points.toLocaleString()} pts • +{entry.weeklyGain} this week
                        </p>
                      </div>
                      
                      <ArrowUpRight className="w-4 h-4 text-apple-green" />
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Friends Tab */}
          <TabsContent value="friends" className="space-y-6">
            {/* Friend Suggestions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <UserPlus className="w-5 h-5 mr-2 text-apple-blue" />
                  People You May Know
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {friendSuggestions.map((friend, index) => (
                    <motion.div
                      key={friend.id}
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <ImageWithFallback
                          src={friend.avatar}
                          alt={friend.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <div className="flex items-center space-x-2">
                            <h4 className="font-semibold">{friend.name}</h4>
                            <Badge 
                              size="sm" 
                              style={{ 
                                backgroundColor: getTierColor(friend.tier),
                                color: 'white'
                              }}
                            >
                              L{friend.level}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {friend.mutualFriends} mutual friends
                          </p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {friend.similarInterests.slice(0, 2).map((interest, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {interest}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <Button size="sm">
                        <UserPlus className="w-4 h-4 mr-1" />
                        Add
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="text-center py-8">
              <div className="w-20 h-20 rounded-full bg-apple-blue/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">{user.name.charAt(0)}</span>
              </div>
              <h2 className="text-xl font-bold">{user.name}</h2>
              <p className="text-muted-foreground">Level {user.level} • {user.pointsTier} Tier</p>
              <div className="flex justify-center space-x-4 mt-4">
                <div className="text-center">
                  <p className="text-lg font-bold">{user.points.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Points</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold">{user.achievements?.length || 0}</p>
                  <p className="text-xs text-muted-foreground">Achievements</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold">{user.streakDays}</p>
                  <p className="text-xs text-muted-foreground">Day Streak</p>
                </div>
              </div>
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
            { icon: MessageCircle, label: 'Feed', active: selectedTab === 'feed' },
            { icon: TrendingUp, label: 'Discover', active: selectedTab === 'discover' },
            { icon: Users, label: 'Friends', active: selectedTab === 'friends' },
            { icon: User, label: 'Profile', active: selectedTab === 'profile' },
            { icon: ArrowUpRight, label: 'Back', onClick: () => onNavigate('home') }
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