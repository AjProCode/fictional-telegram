import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Avatar } from './ui/avatar';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageCircle, Send, Mic, Camera, Image, Star, ShoppingBag,
  Zap, Sparkles, Bot, User, Gift, Award, Target, TrendingUp,
  Package, Heart, Share2, MapPin, Clock, Search, Filter,
  ChevronRight, ArrowUp, Lightbulb, ShoppingCart, Eye,
  CheckCircle, AlertCircle, Info, ThumbsUp, ThumbsDown,
  Bookmark, Volume2, VolumeX, MoreHorizontal, Refresh
} from 'lucide-react';
import { User as UserType, Product, CartItem } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { getGeminiService, AI_PERSONALITIES, isGeminiConfigured } from '../utils/gemini-ai';

interface SmartAssistantProps {
  user: UserType;
  cart: CartItem[];
  onNavigate: (screen: string) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onSelectVendor: (vendorId: string) => void;
}

type MessageType = 'text' | 'product' | 'vendor' | 'recommendation' | 'order_status' | 'achievement' | 'tip';

interface Message {
  id: string;
  type: MessageType;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
  data?: any;
  suggestions?: string[];
  products?: Product[];
  isTyping?: boolean;
}

// Sample AI responses and data
const sampleProducts = [
  {
    id: 'ai_rec_1',
    name: 'Premium Saffron Threads',
    price: 890,
    originalPrice: 1200,
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300',
    vendor: 'Maharaja Spice House',
    category: 'Spices',
    rating: 4.9,
    description: 'Grade A Kashmiri saffron threads, hand-picked and sun-dried',
    madeInIndia: true,
    inStock: true,
    aiScore: 98,
    reason: 'Based on your recent spice purchases and high quality preference'
  },
  {
    id: 'ai_rec_2',
    name: 'Handwoven Silk Scarf',
    price: 1250,
    originalPrice: 1800,
    image: 'https://images.unsplash.com/photo-1583743089949-628adac3dd8a?w=300',
    vendor: 'Bunkar Collective',
    category: 'Textiles',
    rating: 4.7,
    description: 'Traditional Banarasi silk scarf with intricate patterns',
    madeInIndia: true,
    inStock: true,
    aiScore: 95,
    reason: 'Perfect match for your interest in handloom textiles'
  }
];

const quickSuggestions = [
  "What's trending today?",
  "Show me organic products",
  "Find Made in India electronics",
  "Track my last order",
  "What can I buy with my points?",
  "Suggest something for Diwali",
  "Best deals this week",
  "Help me plan a gift"
];

const aiPersonalities = Object.entries(AI_PERSONALITIES).map(([key, personality]) => ({
  id: key,
  personality: key,
  name: personality.name,
  description: personality.responseStyle,
  avatar: key === 'maya' ? '🛍️' : key === 'arjun' ? '🎯' : '✨',
  tone: key === 'maya' ? 'friendly' : key === 'arjun' ? 'analytical' : 'practical'
}));

export function SmartAssistant({ user, cart, onNavigate, onAddToCart, onSelectVendor }: SmartAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      type: 'text',
      content: `Hello ${user.name}! 👋 I'm your personal shopping assistant. I can help you discover products, track orders, find deals, and answer any questions about SwaDesi. What would you like to explore today?`,
      sender: 'assistant',
      timestamp: new Date(),
      suggestions: quickSuggestions.slice(0, 4)
    }
  ]);
  
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [selectedPersonality, setSelectedPersonality] = useState(aiPersonalities[0]);
  const [showSuggestions, setShowSuggestions] = useState(true);
  
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const addMessage = (message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...message,
      id: `msg_${Date.now()}_${Math.random()}`,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const generateAIResponse = async (userMessage: string) => {
    setIsTyping(true);
    setShowSuggestions(false);
    
    try {
      if (isGeminiConfigured()) {
        // Get the current personality
        const currentPersonality = selectedPersonality.personality.toLowerCase() as keyof typeof AI_PERSONALITIES;
        const geminiService = getGeminiService();
        
        // Generate response using Gemini AI
        const response = await geminiService.getPersonalizedResponse(
          userMessage,
          currentPersonality,
          {
            userProfile: user,
            recentActivity: [`Cart items: ${cart.length}`, `Points: ${user.points}`],
            currentPage: 'assistant'
          }
        );
        
        // Enhanced response with GDP impact if relevant
        let enhancedResponse = response;
        if (userMessage.toLowerCase().includes('gdp') || userMessage.toLowerCase().includes('impact') || userMessage.toLowerCase().includes('economy')) {
          const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
          if (cartTotal > 0) {
            const gdpInsight = await geminiService.generateGDPInsight(cartTotal, 'Mixed Products', 'India');
            enhancedResponse += `\n\n🇮🇳 GDP Impact: ${gdpInsight}`;
          }
        }
        
        // Get product recommendations if the message is about products
        let products: Product[] | undefined;
        if (userMessage.toLowerCase().includes('recommend') || userMessage.toLowerCase().includes('suggest') || userMessage.toLowerCase().includes('product')) {
          try {
            const recommendations = await geminiService.generateProductRecommendations(
              user.preferences || {},
              [],
              userMessage.toLowerCase().includes('food') ? 'Food & Beverages' : undefined
            );
            // Convert to product format (using sample products as base)
            products = recommendations.slice(0, 3).map((name, index) => ({
              ...sampleProducts[index % sampleProducts.length],
              name,
              id: `rec_${Date.now()}_${index}`
            }));
          } catch (error) {
            console.log('Product recommendations failed, using samples');
            products = sampleProducts.slice(0, 3);
          }
        }
        
        addMessage({
          type: products ? 'recommendation' : 'text',
          content: enhancedResponse,
          sender: 'assistant',
          products,
          suggestions: [
            'Show GDP impact',
            'Recommend products',
            'How to earn points?',
            'Find vendors'
          ]
        });
      } else {
        throw new Error('Gemini not configured');
      }
      
    } catch (error) {
      console.error('Error generating AI response:', error);
      
      // Fallback to original logic for reliability
      const lowerMessage = userMessage.toLowerCase();
      
      if (lowerMessage.includes('trending') || lowerMessage.includes('popular')) {
        addMessage({
          type: 'recommendation',
          content: "Here are today's trending products! These items are flying off the shelves and getting amazing reviews from our community. 🔥",
          sender: 'assistant',
          products: sampleProducts,
          suggestions: ["Show me more trends", "What's popular in electronics?", "Any seasonal specials?"]
        });
      } else if (lowerMessage.includes('points') || lowerMessage.includes('redeem')) {
        addMessage({
          type: 'achievement',
          content: `You currently have ${user.points.toLocaleString()} points! 🏆 That's enough to get ₹${Math.floor(user.points / 10)} off your next order.`,
          sender: 'assistant',
          suggestions: ["How to earn more points?", "Redeem points now", "Show achievement progress"]
        });
      } else {
        addMessage({
          type: 'text',
          content: "I'm here to help with your SwaDesi shopping! I can assist with product recommendations, order tracking, deals, and more. What would you like to explore? 😊",
          sender: 'assistant',
          suggestions: ["Show me recommendations", "What's new today?", "Help with orders", "Find specific products"]
        });
      }
    }
    
    setIsTyping(false);
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    // Add user message
    addMessage({
      type: 'text',
      content: inputMessage,
      sender: 'user'
    });

    const userMsg = inputMessage;
    setInputMessage('');

    // Generate AI response
    await generateAIResponse(userMsg);
  };

  const handleSuggestionClick = async (suggestion: string) => {
    addMessage({
      type: 'text',
      content: suggestion,
      sender: 'user'
    });
    await generateAIResponse(suggestion);
  };

  const toggleVoiceInput = () => {
    setIsListening(!isListening);
    // In a real app, you'd implement speech recognition here
    if (!isListening) {
      setTimeout(() => setIsListening(false), 3000);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b"
      >
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-10 h-10 rounded-full bg-apple-blue/20 flex items-center justify-center"
              >
                <Bot className="w-6 h-6 text-apple-blue" />
              </motion.div>
              <div>
                <h1 className="text-lg font-bold">{selectedPersonality.name}</h1>
                <p className="text-xs text-muted-foreground">{selectedPersonality.description}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="icon">
                <Search className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* AI Personality Selector */}
          <div className="flex space-x-2 mt-3">
            {aiPersonalities.map((personality) => (
              <Button
                key={personality.id}
                variant={selectedPersonality.id === personality.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedPersonality(personality)}
                className="text-xs"
              >
                <span className="mr-1">{personality.avatar}</span>
                {personality.name.split(' ')[1]}
              </Button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Messages */}
      <ScrollArea 
        ref={scrollAreaRef}
        className="flex-1 px-4 py-6"
      >
        <div className="space-y-4 pb-4">
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                  {/* Avatar */}
                  <div className={`flex items-end space-x-2 ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      message.sender === 'user' 
                        ? 'bg-apple-blue text-white' 
                        : 'bg-apple-green/20 text-apple-green'
                    }`}>
                      {message.sender === 'user' ? (
                        <User className="w-4 h-4" />
                      ) : (
                        <Bot className="w-4 h-4" />
                      )}
                    </div>

                    <div className="flex-1 space-y-2">
                      {/* Message Content */}
                      <Card className={`p-3 ${
                        message.sender === 'user' 
                          ? 'bg-apple-blue text-white ml-8' 
                          : 'bg-muted mr-8'
                      }`}>
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        
                        {/* Products */}
                        {message.products && (
                          <div className="mt-4 space-y-3">
                            {message.products.map((product) => (
                              <Card key={product.id} className="p-3 bg-background/50">
                                <div className="flex space-x-3">
                                  <ImageWithFallback
                                    src={product.image}
                                    alt={product.name}
                                    className="w-16 h-16 rounded-lg object-cover"
                                  />
                                  <div className="flex-1 min-w-0">
                                    <h4 className="font-semibold text-sm">{product.name}</h4>
                                    <p className="text-xs text-muted-foreground">{product.vendor}</p>
                                    <div className="flex items-center space-x-2 mt-1">
                                      <span className="font-bold">₹{product.price}</span>
                                      {product.originalPrice && product.originalPrice > product.price && (
                                        <span className="text-xs line-through text-muted-foreground">
                                          ₹{product.originalPrice}
                                        </span>
                                      )}
                                      <div className="flex items-center">
                                        <Star className="w-3 h-3 text-apple-yellow fill-current" />
                                        <span className="text-xs ml-1">{product.rating}</span>
                                      </div>
                                    </div>
                                    {(product as any).aiScore && (
                                      <div className="mt-1">
                                        <Badge className="bg-apple-green text-white text-xs">
                                          <Sparkles className="w-3 h-3 mr-1" />
                                          AI Match: {(product as any).aiScore}%
                                        </Badge>
                                      </div>
                                    )}
                                  </div>
                                  <div className="flex flex-col space-y-1">
                                    <Button 
                                      size="sm" 
                                      onClick={() => onAddToCart(product, 1)}
                                      className="h-8"
                                    >
                                      <ShoppingCart className="w-3 h-3 mr-1" />
                                      Add
                                    </Button>
                                    <Button variant="outline" size="sm" className="h-8">
                                      <Eye className="w-3 h-3" />
                                    </Button>
                                  </div>
                                </div>
                                {(product as any).reason && (
                                  <div className="mt-2 p-2 bg-apple-blue/10 rounded text-xs">
                                    <Lightbulb className="w-3 h-3 inline mr-1" />
                                    {(product as any).reason}
                                  </div>
                                )}
                              </Card>
                            ))}
                          </div>
                        )}

                        {/* Suggestions */}
                        {message.suggestions && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {message.suggestions.map((suggestion, idx) => (
                              <Button
                                key={idx}
                                variant="outline"
                                size="sm"
                                onClick={() => handleSuggestionClick(suggestion)}
                                className="h-7 text-xs"
                              >
                                {suggestion}
                              </Button>
                            ))}
                          </div>
                        )}
                      </Card>

                      {/* Timestamp */}
                      <p className={`text-xs text-muted-foreground ${
                        message.sender === 'user' ? 'text-right mr-8' : 'ml-8'
                      }`}>
                        {formatTime(message.timestamp)}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="flex items-end space-x-2">
                <div className="w-8 h-8 rounded-full bg-apple-green/20 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-apple-green" />
                </div>
                <Card className="p-3 bg-muted">
                  <div className="flex space-x-1">
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      className="w-2 h-2 bg-apple-green rounded-full"
                    />
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      className="w-2 h-2 bg-apple-green rounded-full"
                    />
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      className="w-2 h-2 bg-apple-green rounded-full"
                    />
                  </div>
                </Card>
              </div>
            </motion.div>
          )}
        </div>
      </ScrollArea>

      {/* Quick Suggestions */}
      {showSuggestions && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="px-4 py-3 border-t bg-background/95"
        >
          <div className="flex items-center space-x-2 mb-2">
            <Sparkles className="w-4 h-4 text-apple-blue" />
            <span className="text-sm font-medium">Quick suggestions:</span>
          </div>
          <ScrollArea orientation="horizontal" className="w-full whitespace-nowrap">
            <div className="flex space-x-2">
              {quickSuggestions.map((suggestion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="whitespace-nowrap"
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </ScrollArea>
        </motion.div>
      )}

      {/* Input Area */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="sticky bottom-0 bg-background/95 backdrop-blur-sm border-t p-4"
      >
        <div className="flex items-center space-x-3">
          <Button 
            variant="outline" 
            size="icon"
            onClick={toggleVoiceInput}
            className={isListening ? 'bg-apple-red text-white' : ''}
          >
            <Mic className="w-4 h-4" />
          </Button>
          
          <div className="flex-1 relative">
            <Input
              ref={inputRef}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask me anything about products, orders, or deals..."
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="pr-12"
            />
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex space-x-1">
              <Button variant="ghost" size="icon" className="w-8 h-8">
                <Camera className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="w-8 h-8">
                <Image className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <Button 
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isTyping}
            className="px-6"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>

        {/* Voice Input Indicator */}
        {isListening && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-2 p-2 bg-apple-red/10 border border-apple-red/20 rounded-lg text-center"
          >
            <div className="flex items-center justify-center space-x-2">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-2 h-2 bg-apple-red rounded-full"
              />
              <span className="text-sm text-apple-red">Listening...</span>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}