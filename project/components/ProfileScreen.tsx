import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { ArrowLeft, User, Zap, Package, Upload, Star, LogOut, Settings, HelpCircle, Gift, Crown, Award, Trophy, TrendingUp, Calendar, Target, MapPin, Bot, Sparkles } from 'lucide-react';
import { User as UserType, BillUpload, Order, PointsActivity } from '../App';
import { Address, AddressManager } from './AddressManager';
import { GeminiConfig } from './GeminiConfig';

interface ProfileScreenProps {
  user: UserType;
  billUploads: (Omit<BillUpload, 'image'> & { imageUrl: string })[];
  orders: Order[];
  pointsActivity?: PointsActivity[];
  onNavigate: (screen: 'home' | 'vendor' | 'cart' | 'bills' | 'orders' | 'profile' | 'chat') => void;
  onLogout: () => void;
  onClearAllData?: () => void;
  onUpdateUserAddresses?: (addresses: Address[]) => void;
}

export function ProfileScreen({ user, billUploads, orders, pointsActivity = [], onNavigate, onLogout, onClearAllData, onUpdateUserAddresses }: ProfileScreenProps) {
  const [showAddressManager, setShowAddressManager] = useState(false);
  const [showGeminiConfig, setShowGeminiConfig] = useState(false);
  const totalOrderValue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalPointsEarned = billUploads.filter(bill => bill.verified).reduce((sum, bill) => sum + bill.pointsEarned, 0) +
                           orders.filter(order => order.status === 'delivered').reduce((sum, order) => sum + order.pointsEarned, 0);
  const verifiedBills = billUploads.filter(bill => bill.verified).length;
  const deliveredOrders = orders.filter(order => order.status === 'delivered').length;

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'platinum': return <Crown className="w-6 h-6" />;
      case 'gold': return <Trophy className="w-6 h-6" />;
      case 'silver': return <Award className="w-6 h-6" />;
      default: return <Zap className="w-6 h-6" />;
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'platinum': return 'apple-purple';
      case 'gold': return 'apple-yellow';
      case 'silver': return 'apple-gray-4';
      default: return 'apple-orange';
    }
  };

  const getTierBenefits = (tier: string) => {
    switch (tier) {
      case 'platinum': return ['2x Points on all purchases', 'Free delivery', 'Priority support', 'Exclusive deals'];
      case 'gold': return ['1.5x Points on all purchases', 'Free delivery on ₹500+', 'Early access to sales'];
      case 'silver': return ['1.2x Points on all purchases', 'Free delivery on ₹999+'];
      default: return ['Standard points on purchases', 'Regular delivery charges'];
    }
  };

  const getNextTierTarget = (tier: string, lifetimePoints: number) => {
    switch (tier) {
      case 'bronze': return { next: 'Silver', target: 2000, current: lifetimePoints, pointsNeeded: 2000 - lifetimePoints };
      case 'silver': return { next: 'Gold', target: 5000, current: lifetimePoints, pointsNeeded: 5000 - lifetimePoints };
      case 'gold': return { next: 'Platinum', target: 10000, current: lifetimePoints, pointsNeeded: 10000 - lifetimePoints };
      default: return null;
    }
  };

  const nextTier = getNextTierTarget(user.pointsTier, user.pointsLifetime);
  const tierBenefits = getTierBenefits(user.pointsTier);

  // Recent points activity (last 5)
  const recentActivity = pointsActivity.slice(0, 5);

  if (showGeminiConfig) {
    return (
      <GeminiConfig
        onClose={() => setShowGeminiConfig(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gray-900 text-white p-4">
        <div className="flex items-center gap-3">
          <Button
            size="sm"
            variant="secondary"
            className="bg-gray-800 hover:bg-gray-700"
            onClick={() => onNavigate('home')}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-lg font-black">Profile</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* User Info */}
        <Card className="bg-card border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 bg-${getTierColor(user.pointsTier)} rounded-full flex items-center justify-center`}>
                <User className="w-8 h-8 text-white" />
              </div>
              
              <div className="flex-1">
                <h2 className="text-xl font-black">{user.name}</h2>
                <p className="text-muted-foreground font-bold">{user.email}</p>
                <p className="text-muted-foreground font-bold">{user.phone}</p>
                
                {/* Tier Badge */}
                <div className="flex items-center gap-2 mt-2">
                  <Badge className={`bg-${getTierColor(user.pointsTier)} text-white font-black`}>
                    {getTierIcon(user.pointsTier)}
                    <span className="ml-1 capitalize">{user.pointsTier} Member</span>
                  </Badge>
                  {user.streakDays > 0 && (
                    <Badge variant="secondary" className="font-bold">
                      🔥 {user.streakDays} day streak
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Points Section */}
        <Card className="bg-secondary text-white border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-black">
              {getTierIcon(user.pointsTier)}
              Reward Points System
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-black text-points-gold mb-2">{user.points}</div>
              <p className="text-gray-300 font-bold">Available Points</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-black/20 p-3 rounded-lg text-center">
                <div className="font-black text-lg text-green-400">{user.pointsLifetime}</div>
                <div className="text-gray-300 font-bold">Lifetime Earned</div>
              </div>
              <div className="bg-black/20 p-3 rounded-lg text-center">
                <div className="font-black text-lg text-blue-400">{user.pointsLifetime - user.points}</div>
                <div className="text-gray-300 font-bold">Points Redeemed</div>
              </div>
            </div>

            {/* Progress to next tier */}
            {nextTier && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold">Progress to {nextTier.next}</span>
                  <span className="text-sm font-bold">{nextTier.pointsNeeded} points needed</span>
                </div>
                <Progress 
                  value={Math.min(100, (nextTier.current / nextTier.target) * 100)} 
                  className="h-3"
                />
                <p className="text-xs text-gray-400 text-center">
                  {nextTier.current}/{nextTier.target} lifetime points
                </p>
              </div>
            )}

            {/* Tier Benefits */}
            <div className="space-y-2">
              <h4 className="font-bold text-sm">Your {user.pointsTier} Benefits:</h4>
              <div className="space-y-1">
                {tierBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <div className="w-1.5 h-1.5 bg-points-gold rounded-full"></div>
                    <span className="text-gray-300 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-apple-blue text-white border-0">
            <CardContent className="p-4 text-center">
              <Package className="w-8 h-8 mx-auto mb-2" />
              <div className="font-black text-xl">{deliveredOrders}</div>
              <div className="text-xs text-blue-200 font-bold">Orders Delivered</div>
              <div className="text-xs text-blue-300 mt-1">₹{totalOrderValue} total value</div>
            </CardContent>
          </Card>
          
          <Card className="bg-apple-purple text-white border-0">
            <CardContent className="p-4 text-center">
              <Upload className="w-8 h-8 mx-auto mb-2" />
              <div className="font-black text-xl">{verifiedBills}</div>
              <div className="text-xs text-purple-200 font-bold">Bills Verified</div>
              <div className="text-xs text-purple-300 mt-1">{billUploads.length} total uploaded</div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Points Activity */}
        {recentActivity.length > 0 && (
          <Card className="bg-card border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-black">
                <TrendingUp className="w-5 h-5" />
                Recent Points Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="font-bold text-sm">{activity.description}</div>
                      <div className="text-xs text-gray-500 font-medium">
                        {activity.date.toLocaleDateString()} • {activity.source.replace('_', ' ')}
                      </div>
                    </div>
                    <div className={`font-bold text-sm ${
                      activity.type === 'earned' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {activity.type === 'earned' ? '+' : '-'}{activity.amount}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <Card className="bg-card border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="font-black">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start font-bold"
              onClick={() => onNavigate('orders')}
            >
              <Package className="w-4 h-4 mr-3" />
              My Orders
            </Button>
            
            <Button
              variant="outline"
              className="w-full justify-start font-bold"
              onClick={() => onNavigate('bills')}
            >
              <Upload className="w-4 h-4 mr-3" />
              Upload Bills
            </Button>
            
            <Button
              variant="outline"
              className="w-full justify-start font-bold"
            >
              <Gift className="w-4 h-4 mr-3" />
              Redeem Rewards
            </Button>

            <Button
              variant="outline"
              className="w-full justify-start font-bold"
            >
              <Target className="w-4 h-4 mr-3" />
              Referral Program
            </Button>
          </CardContent>
        </Card>

        {/* Account */}
        <Card className="bg-card border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="font-black">Account</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start font-bold"
              onClick={() => setShowGeminiConfig(true)}
            >
              <Bot className="w-4 h-4 mr-3" />
              AI Assistant Settings
            </Button>
            
            <Button
              variant="outline"
              className="w-full justify-start font-bold"
            >
              <Settings className="w-4 h-4 mr-3" />
              Settings
            </Button>
            
            <Button
              variant="outline"
              className="w-full justify-start font-bold"
            >
              <HelpCircle className="w-4 h-4 mr-3" />
              Help & Support
            </Button>
            
            <Separator />
            
            {onClearAllData && (
              <Button
                variant="outline"
                className="w-full justify-start text-orange-600 border-orange-200 hover:bg-orange-50 font-bold"
                onClick={onClearAllData}
              >
                <Target className="w-4 h-4 mr-3" />
                Clear All Data
              </Button>
            )}
            
            <Button
              variant="outline"
              className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50 font-bold"
              onClick={onLogout}
            >
              <LogOut className="w-4 h-4 mr-3" />
              Logout
            </Button>
          </CardContent>
        </Card>

        {/* Made in India Badge */}
        <Card className="bg-gradient-to-r from-swadesi-orange to-swadesi-green border-0 text-white shadow-xl">
          <CardContent className="p-6 text-center">
            <Badge className="bg-black/20 text-white mb-3 font-black text-sm px-4 py-2">
              🇮🇳 Made in India Supporter
            </Badge>
            <h3 className="font-black text-lg mb-2">Thank You for Supporting Local!</h3>
            <p className="text-sm text-white/90 font-bold">
              Your purchases help Indian businesses and artisans thrive. Together, we're building a stronger economy!
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Bottom spacing */}
      <div className="h-6"></div>
    </div>
  );
}