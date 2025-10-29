import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, MessageCircle, User, Bot, ShoppingBag, Receipt, MapPin, Gift } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { User as UserType, Order, CartItem } from '../App';
import { getGeminiService, AI_PERSONALITIES, isGeminiConfigured } from '../utils/gemini-ai';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
  suggestions?: string[];
};

type ChatScreenProps = {
  user: UserType;
  cart: CartItem[];
  orders: Order[];
  onNavigate: (screen: 'home' | 'vendor' | 'cart' | 'bills' | 'orders' | 'profile') => void;
};

export function ChatScreen({ user, cart, orders, onNavigate }: ChatScreenProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      text: `Namaste ${user.name}! 🙏 I'm your SwaDesi shopping assistant. I can help you with orders, find products, check your points, or answer any questions about Made in India shopping!`,
      sender: 'assistant',
      timestamp: new Date(),
      suggestions: [
        'Track my recent order',
        'Show me trending products',
        'Check my points balance',
        'Find organic products'
      ]
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const generateResponse = (userMessage: string): { text: string; suggestions?: string[] } => {
    const message = userMessage.toLowerCase();
    
    // Order tracking queries
    if (message.includes('order') && (message.includes('track') || message.includes('status'))) {
      const recentOrder = orders[0];
      if (recentOrder) {
        return {
          text: `Your latest order #${recentOrder.id.slice(-6)} is currently "${recentOrder.status.replace('_', ' ')}" 📦\n\nEstimated delivery: ${recentOrder.estimatedDelivery?.toLocaleTimeString() || 'TBD'}\n\n${
            recentOrder.deliveryPerson ? `Delivery partner: ${recentOrder.deliveryPerson.name} 📞 ${recentOrder.deliveryPerson.phone}` : 'Delivery partner will be assigned soon.'
          }`,
          suggestions: ['View all orders', 'Contact delivery partner', 'Track on map']
        };
      } else {
        return {
          text: `You don't have any recent orders. Why not explore our amazing Made in India products? 🛍️`,
          suggestions: ['Browse vendors', 'Show trending products', 'View cart']
        };
      }
    }

    // Points and rewards queries
    if (message.includes('point') || message.includes('reward') || message.includes('balance')) {
      return {
        text: `Your SwaDesi Points Summary 🏆\n\n💰 Current Balance: ${user.points} points\n🏅 Lifetime Points: ${user.pointsLifetime} points\n⭐ Tier: ${user.pointsTier.charAt(0).toUpperCase() + user.pointsTier.slice(1)}\n🔥 Streak: ${user.streakDays} days\n\nTip: ${user.pointsTier === 'bronze' ? 'Earn 800+ more points to reach Silver tier!' : user.pointsTier === 'silver' ? 'Earn 2800+ more points to reach Gold tier!' : user.pointsTier === 'gold' ? 'Earn 5000+ more points to reach Platinum tier!' : 'You\'re at the highest tier! 🎉'}`,
        suggestions: ['How to earn more points?', 'Upload a bill', 'View points history']
      };
    }

    // Cart queries
    if (message.includes('cart') || message.includes('bag')) {
      if (cart.length > 0) {
        const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        return {
          text: `Your cart contains ${cart.length} item${cart.length > 1 ? 's' : ''} 🛒\n\nTotal: ₹${total.toFixed(2)}\n\n${cart.map(item => `• ${item.product.name} (${item.quantity}x)`).join('\n')}\n\nReady to checkout?`,
          suggestions: ['View cart', 'Proceed to checkout', 'Continue shopping']
        };
      } else {
        return {
          text: `Your cart is empty! Let's find some amazing Made in India products for you 🛍️`,
          suggestions: ['Browse vendors', 'Show trending products', 'Find organic products']
        };
      }
    }

    // Product recommendations
    if (message.includes('recommend') || message.includes('suggest') || message.includes('trending') || message.includes('popular')) {
      const categories = ['organic', 'handcrafted', 'traditional', 'beauty', 'clothing', 'spices', 'ayurvedic'];
      const randomCategory = categories[Math.floor(Math.random() * categories.length)];
      return {
        text: `I recommend checking out our ${randomCategory} collection! 🌟\n\nHere are some trending Made in India products:\n\n🥥 Organic coconut oil from Kerala\n🧴 Handmade herbal soaps from Gujarat\n🌶️ Premium spices from Karnataka\n👗 Traditional textiles from Rajasthan\n\nAll these support local artisans and come with authentic quality guarantees!`,
        suggestions: ['Browse organic products', 'View handcrafted items', 'Show beauty products']
      };
    }

    // Made in India focus
    if (message.includes('made in india') || message.includes('local') || message.includes('artisan')) {
      return {
        text: `SwaDesi is proud to support local Indian artisans and businesses! 🇮🇳\n\n✨ 100% authentic Made in India products\n🤝 Direct support to local communities\n🌱 Sustainable and eco-friendly options\n💎 Traditional craftsmanship preserved\n\nEvery purchase helps preserve our rich cultural heritage while supporting local livelihoods!`,
        suggestions: ['Find artisan products', 'View eco-friendly items', 'Support women entrepreneurs']
      };
    }

    // Bill upload help
    if (message.includes('bill') || message.includes('receipt') || message.includes('upload')) {
      return {
        text: `Upload your shopping bills to earn bonus points! 📋✨\n\nHow it works:\n📸 Take a clear photo of your bill\n🏪 Ensure vendor name is visible\n💵 Amount should be clearly readable\n⚡ Earn 5% back in points (with tier multipliers!)\n\n✅ Verification usually takes 2-3 minutes\n🎁 Verified bills instantly add points to your account`,
        suggestions: ['Upload a bill now', 'Check verification status', 'View bill history']
      };
    }

    // Delivery and shipping
    if (message.includes('delivery') || message.includes('shipping') || message.includes('time')) {
      return {
        text: `SwaDesi Delivery Information 🚚\n\n⚡ Express Delivery: 30-45 minutes\n📦 Standard Delivery: 2-4 hours\n🆓 Free delivery on orders above ₹299\n🕐 Delivery slots: 9 AM - 11 PM\n📱 Real-time tracking with GPS\n\nAll deliveries are handled by our trusted local partners who know the best routes in your area!`,
        suggestions: ['Track current order', 'Schedule delivery', 'View delivery areas']
      };
    }

    // General help and navigation
    if (message.includes('help') || message.includes('how') || message.includes('what can you do')) {
      return {
        text: `I can help you with: 💫\n\n🛒 Finding and ordering products\n📦 Tracking your orders\n💰 Managing your points & rewards\n📋 Uploading bills for points\n🏪 Discovering new vendors\n📱 Navigating the app\n🎯 Personalized recommendations\n\nJust ask me anything about SwaDesi shopping!`,
        suggestions: ['Browse products', 'Check my orders', 'Earn more points', 'Find vendors']
      };
    }

    // Default response with personalized touch
    const responses = [
      `I'd be happy to help you with that! Could you please be more specific about what you're looking for? 😊`,
      `That's interesting! Let me help you find exactly what you need in our Made in India marketplace 🛍️`,
      `I'm here to make your SwaDesi shopping experience amazing! What would you like to explore? ✨`,
      `Great question! As your shopping assistant, I can help you discover authentic Indian products and manage your account 🙏`
    ];

    return {
      text: responses[Math.floor(Math.random() * responses.length)],
      suggestions: ['Show my points', 'Browse vendors', 'Track orders', 'Upload bill']
    };
  };

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: `user_${Date.now()}`,
      text: text.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      if (isGeminiConfigured()) {
        // Use Gemini AI for intelligent responses
        const geminiService = getGeminiService();
        const response = await geminiService.getPersonalizedResponse(
          text,
          'maya', // Use Maya as the default personality
          {
            userProfile: user,
            recentActivity: orders.slice(0, 3).map(o => `Order ${o.id.slice(-6)}: ${o.status}`),
            currentPage: 'chat'
          }
        );
        
        // Add GDP impact information if relevant
        let enhancedResponse = response;
        if (text.toLowerCase().includes('gdp') || text.toLowerCase().includes('economy') || text.toLowerCase().includes('impact')) {
          const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);
          const gdpInsight = await geminiService.generateGDPInsight(totalSpent, 'Mixed', 'India');
          enhancedResponse += `\n\n💰 Economic Impact: ${gdpInsight}`;
        }
        
        const assistantMessage: Message = {
          id: `assistant_${Date.now()}`,
          text: enhancedResponse,
          sender: 'assistant',
          timestamp: new Date(),
          suggestions: ['Show my points', 'GDP impact', 'Browse vendors', 'Track orders']
        };

        setMessages(prev => [...prev, assistantMessage]);
      } else {
        throw new Error('Gemini not configured');
      }
    } catch (error) {
      console.error('Error generating response:', error);
      
      // Enhanced fallback response using the built-in logic
      const fallbackResponse = generateResponse(text);
      
      const assistantMessage: Message = {
        id: `assistant_${Date.now()}`,
        text: fallbackResponse.text,
        sender: 'assistant',
        timestamp: new Date(),
        suggestions: fallbackResponse.suggestions || ['Show my points', 'Browse vendors', 'Track orders', 'Upload bill']
      };

      setMessages(prev => [...prev, assistantMessage]);
    }
    
    setIsTyping(false);
  };

  const handleSuggestionClick = (suggestion: string) => {
    sendMessage(suggestion);
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'cart':
        onNavigate('cart');
        break;
      case 'orders':
        onNavigate('orders');
        break;
      case 'bills':
        onNavigate('bills');
        break;
      case 'profile':
        onNavigate('profile');
        break;
      default:
        sendMessage(action);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-card border-b border-border">
        <div className="flex items-center justify-between p-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => onNavigate('home')}
            className="apple-button"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-apple-blue to-apple-purple flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-lg">SwaDesi Assistant</h1>
              <p className="text-sm text-muted-foreground">Always here to help</p>
            </div>
          </div>
          
          <div className="w-10" /> {/* Spacer for centering */}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-4 border-b border-border">
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleQuickAction('cart')}
            className="flex items-center gap-2 whitespace-nowrap"
          >
            <ShoppingBag className="w-4 h-4" />
            Cart ({cart.length})
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleQuickAction('orders')}
            className="flex items-center gap-2 whitespace-nowrap"
          >
            <MapPin className="w-4 h-4" />
            Orders ({orders.length})
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleQuickAction('bills')}
            className="flex items-center gap-2 whitespace-nowrap"
          >
            <Receipt className="w-4 h-4" />
            Upload Bill
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleQuickAction('profile')}
            className="flex items-center gap-2 whitespace-nowrap"
          >
            <Gift className="w-4 h-4" />
            {user.points} Points
          </Button>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 h-[calc(100vh-200px)]" ref={scrollAreaRef}>
        <div className="p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {message.sender === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-apple-blue to-apple-purple flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}
              
              <div className={`max-w-[80%] ${message.sender === 'user' ? 'order-2' : ''}`}>
                <Card className={`p-3 ${
                  message.sender === 'user' 
                    ? 'bg-apple-blue text-white ml-auto' 
                    : 'bg-card'
                }`}>
                  <p className="whitespace-pre-line">{message.text}</p>
                  <p className="text-xs opacity-60 mt-2">
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </Card>
                
                {message.suggestions && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {message.suggestions.map((suggestion, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="cursor-pointer hover:bg-accent transition-colors"
                        onClick={() => handleSuggestionClick(suggestion)}
                      >
                        {suggestion}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              
              {message.sender === 'user' && (
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-1 order-3">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
          
          {isTyping && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-apple-blue to-apple-purple flex items-center justify-center flex-shrink-0 mt-1">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <Card className="p-3 bg-card">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="p-4 border-t border-border bg-background sticky bottom-0">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask me anything about SwaDesi..."
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage(inputText);
                }
              }}
              className="pr-12"
              disabled={isTyping}
            />
          </div>
          
          <Button
            onClick={() => sendMessage(inputText)}
            disabled={!inputText.trim() || isTyping}
            className="apple-button"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}