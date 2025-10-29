import React, { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Progress } from './ui/progress';
import { Slider } from './ui/slider';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  ArrowLeft, 
  Star, 
  Heart, 
  Share2, 
  Plus, 
  Minus, 
  ShoppingCart,
  Truck,
  Shield,
  RotateCcw,
  Award,
  Clock,
  MapPin,
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  CheckCircle,
  Info,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Gift,
  CreditCard,
  Calculator,
  Bookmark,
  GitCompare,
  AlertTriangle,
  Package,
  Headphones,
  Camera,
  Palette,
  Ruler,
  Users,
  HelpCircle,
  Tag,
  Zap,
  TrendingUp,
  Globe,
  Verified,
  Crown,
  Sparkles,
  RefreshCw,
  Copy,
  ExternalLink,
  Eye,
  Play,
  Volume2,
  Wifi,
  Monitor,
  Smartphone,
  MousePointer,
  Layers,
  Target,
  Brain,
  BarChart3,
  Flame,
  Timer,
  Calendar,
  Search,
  Filter,
  SortDesc,
  Repeat,
  Settings,
  Fingerprint,
  Lock,
  Gamepad2,
  Trophy,
  Leaf,
  Recycle,
  TreePine,
  ChevronDown,
  ChevronUp,
  Mic,
  Video,
  UserCheck,
  Lightbulb,
  Building,
  MapPinIcon,
  Compass,
  Radio,
  Bell,
  Scissors,
  Palette as PaletteIcon,
  Wand2,
  Scan,
  Box,
  Layers3,
  Activity,
  TrendingDown
} from 'lucide-react';
import { Product, CartItem, User } from '../App';
import { motion, AnimatePresence } from 'motion/react';

interface ProductScreenProps {
  product: Product;
  cart: CartItem[];
  user: User;
  onNavigate: (screen: 'home' | 'vendor' | 'cart' | 'bills' | 'orders' | 'profile' | 'chat' | 'product') => void;
  onGoBack: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

interface Review {
  id: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  date: Date;
  verified: boolean;
  helpful: number;
  images?: string[];
  pros?: string[];
  cons?: string[];
  recommend: boolean;
  size?: string;
  variant?: string;
}

interface ProductSpecification {
  category: string;
  specs: { label: string; value: string; }[];
}

interface ProductVariant {
  id: string;
  name: string;
  color?: string;
  size?: string;
  price: number;
  inStock: boolean;
  image?: string;
}

interface RelatedProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
  discount?: number;
}

interface QnA {
  id: string;
  question: string;
  answer: string;
  askedBy: string;
  answeredBy: string;
  date: Date;
  helpful: number;
}

interface DeliveryOption {
  id: string;
  name: string;
  price: number;
  time: string;
  description: string;
  icon: any;
}

export function ProductScreen({ product, cart, user, onNavigate, onGoBack, onAddToCart }: ProductScreenProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isImageFullscreen, setIsImageFullscreen] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [selectedDeliveryOption, setSelectedDeliveryOption] = useState<DeliveryOption | null>(null);
  const [showEMICalculator, setShowEMICalculator] = useState(false);
  const [pincode, setPincode] = useState('');
  const [deliveryAvailable, setDeliveryAvailable] = useState<boolean | null>(null);
  const [view360Active, setView360Active] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([]);
  const imageRef = useRef<HTMLDivElement>(null);
  
  // Advanced premium features
  const [showARView, setShowARView] = useState(false);
  const [showSizeGuideAI, setShowSizeGuideAI] = useState(false);
  const [showPriceAlert, setShowPriceAlert] = useState(false);
  const [showExpertConsult, setShowExpertConsult] = useState(false);
  const [showSustainabilityInfo, setShowSustainabilityInfo] = useState(false);
  const [showVideoDemo, setShowVideoDemo] = useState(false);
  const [showLiveChat, setShowLiveChat] = useState(false);
  const [showPersonalization, setShowPersonalization] = useState(false);
  const [showRecentViewers, setShowRecentViewers] = useState(false);
  const [showInstallmentPlan, setShowInstallmentPlan] = useState(false);
  const [showBulkDiscount, setShowBulkDiscount] = useState(false);
  const [currentViewers, setCurrentViewers] = useState(Math.floor(Math.random() * 47) + 23);
  const [priceHistory, setPriceHistory] = useState<{ date: string; price: number; }[]>([]);
  const [recentPurchases, setRecentPurchases] = useState<string[]>([]);
  const [aiRecommendations, setAiRecommendations] = useState<string[]>([]);
  const [stockUrgency, setStockUrgency] = useState(Math.floor(Math.random() * 15) + 5);
  const [carbonFootprint, setCarbonFootprint] = useState('2.3 kg CO₂');
  const [sustainabilityScore, setSustainabilityScore] = useState(87);
  const [qualityScore, setQualityScore] = useState(94);
  const [freshnessMeter, setFreshnessMeter] = useState(96);
  const [expertRating, setExpertRating] = useState(4.9);
  const [popularityTrend, setPopularityTrend] = useState('+23%');
  const [voiceSearchActive, setVoiceSearchActive] = useState(false);
  const [reviewSearch, setReviewSearch] = useState('');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const cartItem = cart.find(item => item.product.id === product.id);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Enhanced product images with 360° view simulation
  const productImages = [
    product.image,
    'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=800',
    'https://images.unsplash.com/photo-1586985289853-fa96ec3a9874?w=800',
    'https://images.unsplash.com/photo-1586985289766-8b6f7d0b9a2f?w=800',
    'https://images.unsplash.com/photo-1586985289699-c92a0e95dfc9?w=800'
  ];

  // Product variants
  const variants: ProductVariant[] = [
    {
      id: 'default',
      name: 'Original',
      price: product.price,
      inStock: product.inStock
    },
    {
      id: 'premium',
      name: 'Premium',
      price: product.price + 50,
      inStock: true
    },
    {
      id: 'organic',
      name: 'Organic',
      price: product.price + 30,
      inStock: true
    }
  ];

  // Size options (for applicable products)
  const sizes = ['250g', '500g', '1kg', '2kg'];

  // Delivery options
  const deliveryOptions: DeliveryOption[] = [
    {
      id: 'standard',
      name: 'Standard Delivery',
      price: 0,
      time: '2-3 days',
      description: 'Free delivery on orders above ₹499',
      icon: Truck
    },
    {
      id: 'express',
      name: 'Express Delivery',
      price: 49,
      time: 'Next day',
      description: 'Get it by tomorrow',
      icon: Zap
    },
    {
      id: 'same_day',
      name: 'Same Day Delivery',
      price: 99,
      time: '4-6 hours',
      description: 'Order before 2 PM',
      icon: Clock
    }
  ];

  // Enhanced reviews with more realistic data
  const reviews: Review[] = [
    {
      id: '1',
      userName: 'Priya S.',
      rating: 5,
      title: 'Absolutely authentic and fresh!',
      comment: 'I\'ve been buying spices from various vendors for years, but this one stands out. The aroma hit me the moment I opened the package. You can tell it\'s freshly ground and sourced directly from farms. The packaging is excellent - vacuum sealed to preserve freshness.',
      date: new Date('2024-01-15'),
      verified: true,
      helpful: 47,
      images: [product.image, 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200'],
      pros: ['Fresh aroma', 'Excellent packaging', 'Quick delivery', 'Authentic taste'],
      cons: ['Slightly expensive'],
      recommend: true,
      size: '500g',
      variant: 'Organic'
    },
    {
      id: '2',
      userName: 'Rajesh K.',
      rating: 4,
      title: 'Good quality, will buy again',
      comment: 'Ordered this for my wife who is very particular about spice quality. She was impressed with the color and texture. The taste is authentic and you can feel the difference in your cooking. Only minor issue was delivery took an extra day.',
      date: new Date('2024-01-10'),
      verified: true,
      helpful: 23,
      pros: ['Authentic taste', 'Good texture', 'Value for money'],
      cons: ['Delivery delay'],
      recommend: true,
      size: '1kg'
    },
    {
      id: '3',
      userName: 'Meera J.',
      rating: 5,
      title: 'Best spices I\'ve found online',
      comment: 'This is my third order and I\'m consistently impressed. As someone who grew up in a traditional Indian household, I can vouch for the authenticity. My mother-in-law, who is usually critical of store-bought spices, actually complimented the quality!',
      date: new Date('2024-01-05'),
      verified: true,
      helpful: 89,
      images: [product.image],
      pros: ['Traditional quality', 'Family approved', 'Consistent quality', 'Made in India certified'],
      cons: [],
      recommend: true,
      size: '500g'
    },
    {
      id: '4',
      userName: 'Amit T.',
      rating: 5,
      title: 'Restaurant quality spices',
      comment: 'I run a small restaurant and was skeptical about ordering spices online. But the quality is comparable to what we source from traditional markets. The grind is perfect and the color is vibrant. Will definitely order in bulk.',
      date: new Date('2023-12-28'),
      verified: true,
      helpful: 34,
      pros: ['Restaurant quality', 'Perfect grind', 'Vibrant color', 'Bulk ordering available'],
      cons: [],
      recommend: true,
      size: '2kg',
      variant: 'Premium'
    },
    {
      id: '5',
      userName: 'Kavya R.',
      rating: 3,
      title: 'Decent but not exceptional',
      comment: 'The spice is okay, nothing exceptional. Expected better quality given the price point. The aroma is good but I\'ve had better from local vendors. Packaging was secure though.',
      date: new Date('2023-12-20'),
      verified: true,
      helpful: 12,
      pros: ['Secure packaging', 'Good aroma'],
      cons: ['Price vs quality ratio', 'Average taste'],
      recommend: false,
      size: '250g'
    }
  ];

  // Q&A data
  const qnaData: QnA[] = [
    {
      id: '1',
      question: 'Is this organically grown and pesticide-free?',
      answer: 'Yes, this turmeric is grown using traditional organic farming methods without any pesticides or chemical fertilizers. It\'s certified organic by the Organic Certification Agency of India.',
      askedBy: 'Sneha M.',
      answeredBy: product.vendor,
      date: new Date('2024-01-12'),
      helpful: 28
    },
    {
      id: '2',
      question: 'What is the curcumin percentage in this turmeric?',
      answer: 'Our turmeric powder contains 5.2% curcumin, which is higher than the industry standard of 3-4%. This ensures maximum health benefits and vibrant color.',
      askedBy: 'Dr. Arun P.',
      answeredBy: product.vendor,
      date: new Date('2024-01-08'),
      helpful: 45
    },
    {
      id: '3',
      question: 'How long does it stay fresh after opening?',
      answer: 'When stored in an airtight container away from direct sunlight, it stays fresh for 12-18 months. The packaging includes a resealable pouch to maintain freshness.',
      askedBy: 'Ravi S.',
      answeredBy: product.vendor,
      date: new Date('2024-01-05'),
      helpful: 19
    }
  ];

  // Related products
  const relatedProducts: RelatedProduct[] = [
    {
      id: 'red_chili_powder',
      name: 'Organic Red Chili Powder',
      price: 95,
      image: 'https://images.unsplash.com/photo-1583306865666-bc2b966eea7d?w=300',
      rating: 4.6,
      discount: 15
    },
    {
      id: 'coriander_powder',
      name: 'Fresh Coriander Powder',
      price: 75,
      image: 'https://images.unsplash.com/photo-1599909331387-e3e61e2bb049?w=300',
      rating: 4.4
    },
    {
      id: 'garam_masala',
      name: 'Traditional Garam Masala',
      price: 120,
      image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300',
      rating: 4.7
    },
    {
      id: 'cumin_powder',
      name: 'Roasted Cumin Powder',
      price: 85,
      image: 'https://images.unsplash.com/photo-1506810487851-c4df5e58d677?w=300',
      rating: 4.5
    }
  ];

  // Enhanced specifications
  const specifications: ProductSpecification[] = [
    {
      category: 'Product Details',
      specs: [
        { label: 'Brand', value: product.vendor },
        { label: 'Product Type', value: product.category },
        { label: 'Country of Origin', value: 'India' },
        { label: 'Region', value: 'Erode, Tamil Nadu' },
        { label: 'Made in India Certified', value: product.madeInIndia ? 'Yes' : 'No' }
      ]
    },
    {
      category: 'Quality & Certification',
      specs: [
        { label: 'Organic Certified', value: 'Yes (OCAI)' },
        { label: 'Curcumin Content', value: '5.2%' },
        { label: 'Processing Method', value: 'Stone Ground' },
        { label: 'Pesticide Free', value: 'Yes' },
        { label: 'Shelf Life', value: '18 months' }
      ]
    },
    {
      category: 'Packaging & Storage',
      specs: [
        { label: 'Package Type', value: 'Vacuum Sealed Pouch' },
        { label: 'Resealable', value: 'Yes' },
        { label: 'Storage Instructions', value: 'Cool, dry place' },
        { label: 'Net Weight', value: '500g' },
        { label: 'Gross Weight', value: '520g' }
      ]
    },
    {
      category: 'Nutritional Information',
      specs: [
        { label: 'Calories (per 100g)', value: '312 kcal' },
        { label: 'Protein', value: '9.7g' },
        { label: 'Carbohydrates', value: '67.1g' },
        { label: 'Fat', value: '3.2g' },
        { label: 'Fiber', value: '22.7g' }
      ]
    }
  ];

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    await onAddToCart(product, quantity);
    setNotifications(prev => [...prev, `Added ${quantity} ${product.name} to cart!`]);
    setTimeout(() => {
      setIsAddingToCart(false);
      setNotifications(prev => prev.slice(1));
    }, 3000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setTimeout(() => onNavigate('cart'), 1000);
  };

  const checkPincodeDelivery = (pincode: string) => {
    // Simulate delivery check
    setTimeout(() => {
      const available = Math.random() > 0.2; // 80% chance available
      setDeliveryAvailable(available);
    }, 1000);
  };

  const toggleFavorite = () => {
    setIsFavorited(!isFavorited);
    setNotifications(prev => [...prev, isFavorited ? 'Removed from wishlist' : 'Added to wishlist']);
    setTimeout(() => setNotifications(prev => prev.slice(1)), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out this amazing ${product.category} from ${product.vendor}`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(window.location.href);
      setNotifications(prev => [...prev, 'Product link copied to clipboard!']);
      setTimeout(() => setNotifications(prev => prev.slice(1)), 2000);
    }
  };

  useEffect(() => {
    if (selectedDeliveryOption === null && deliveryOptions.length > 0) {
      setSelectedDeliveryOption(deliveryOptions[0]);
    }
    
    // Initialize premium features data
    initializePremiumFeatures();
    
    // Real-time features
    const viewerInterval = setInterval(() => {
      setCurrentViewers(prev => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        return Math.max(10, Math.min(100, prev + change));
      });
    }, 10000);
    
    const purchaseInterval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% chance every 15 seconds
        const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Pune', 'Hyderabad', 'Kolkata'];
        const randomCity = cities[Math.floor(Math.random() * cities.length)];
        const timeAgo = Math.floor(Math.random() * 10) + 1;
        setRecentPurchases(prev => [
          `Someone from ${randomCity} bought this ${timeAgo} min ago`,
          ...prev.slice(0, 4)
        ]);
      }
    }, 15000);
    
    return () => {
      clearInterval(viewerInterval);
      clearInterval(purchaseInterval);
    };
  }, []);
  
  const initializePremiumFeatures = () => {
    // Generate price history
    const history = [];
    const basePrice = product.price;
    for (let i = 30; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const variation = (Math.random() - 0.5) * 0.2; // ±10% variation
      const price = Math.round(basePrice * (1 + variation));
      history.push({
        date: date.toISOString().split('T')[0],
        price
      });
    }
    setPriceHistory(history);
    
    // Generate AI recommendations
    setAiRecommendations([
      `Based on your purchase of ${product.category}, this is 95% likely to meet your needs`,
      'Users with similar preferences rated this 4.8/5 on average',
      'Optimal quantity for your household size: 2-3 units',
      'Best time to reorder: 3-4 weeks from now'
    ]);
  };

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: (reviews.filter(r => r.rating === rating).length / reviews.length) * 100
  }));

  const currentPrice = selectedVariant?.price || product.price;
  const savings = product.price > currentPrice ? product.price - currentPrice : 0;
  const discountPercentage = savings > 0 ? Math.round((savings / product.price) * 100) : 0;

  return (
    <>
      <div className="min-h-screen bg-background">
        {/* Enhanced Header */}
        <div className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-secondary">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Button
                size="sm"
                variant="ghost"
                className="apple-button"
                onClick={onGoBack}
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <h1 className="font-black tracking-tight">Product Details</h1>
                <p className="text-xs text-apple-gray-6">{product.vendor}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="ghost"
                className="apple-button"
                onClick={toggleFavorite}
              >
                <Heart className={`w-4 h-4 transition-all ${isFavorited ? 'fill-apple-red text-apple-red scale-110' : ''}`} />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="apple-button"
                onClick={handleShare}
              >
                <Share2 className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="apple-button"
                onClick={() => setShowCompare(!showCompare)}
              >
                <GitCompare className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="relative apple-button"
                onClick={() => onNavigate('cart')}
              >
                <ShoppingCart className="w-4 h-4" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-apple-red font-bold animate-pulse">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </div>
          </div>

          {/* Enhanced Trust indicators with real-time data */}
          <div className="px-4 pb-2">
            <div className="flex items-center gap-4 text-xs overflow-x-auto pb-1">
              <div className="flex items-center gap-1 text-apple-green flex-shrink-0">
                <Verified className="w-3 h-3" />
                <span>Verified Seller</span>
              </div>
              <div className="flex items-center gap-1 text-apple-blue flex-shrink-0">
                <Shield className="w-3 h-3" />
                <span>SwaDesi Protected</span>
              </div>
              <div className="flex items-center gap-1 text-apple-orange flex-shrink-0">
                <Award className="w-3 h-3" />
                <span>Quality Assured</span>
              </div>
              <div className="flex items-center gap-1 text-apple-purple flex-shrink-0">
                <Eye className="w-3 h-3" />
                <span>{currentViewers} viewing now</span>
              </div>
              <div className="flex items-center gap-1 text-apple-red flex-shrink-0">
                <Flame className="w-3 h-3" />
                <span>Trending {popularityTrend}</span>
              </div>
              <div className="flex items-center gap-1 text-apple-yellow flex-shrink-0">
                <Timer className="w-3 h-3" />
                <span>Only {stockUrgency} left</span>
              </div>
            </div>
          </div>
          
          {/* Real-time social proof notifications */}
          <AnimatePresence>
            {recentPurchases.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="px-4 pb-2"
              >
                <div className="bg-apple-green/10 border border-apple-green/20 rounded-lg p-2">
                  <div className="flex items-center gap-2 text-xs text-apple-green">
                    <UserCheck className="w-3 h-3" />
                    <span>{recentPurchases[0]}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Floating notifications */}
        <AnimatePresence>
          {notifications.map((notification, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: -50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -50, scale: 0.8 }}
              className="fixed top-20 left-1/2 transform -translate-x-1/2 z-60 bg-apple-green text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg"
              style={{ zIndex: 60 }}
            >
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                {notification}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        <ScrollArea className="h-[calc(100vh-140px)]">
          <div className="p-4 space-y-6">
            {/* Enhanced Product Gallery */}
            <Card className="overflow-hidden apple-card">
              <CardContent className="p-0">
                <div className="relative">
                  <div 
                    ref={imageRef}
                    className="aspect-square relative overflow-hidden cursor-zoom-in"
                    style={{ transform: `scale(${zoomLevel})` }}
                    onClick={() => setIsImageFullscreen(true)}
                  >
                    <ImageWithFallback
                      src={productImages[selectedImageIndex]}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300"
                    />
                    
                    {/* Zoom overlay */}
                    <div className="absolute inset-0 bg-black/0 hover:bg-black/5 transition-colors flex items-center justify-center opacity-0 hover:opacity-100">
                      <div className="bg-black/50 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
                        <ZoomIn className="w-4 h-4" />
                        Click to zoom
                      </div>
                    </div>
                  </div>
                  
                  {/* Enhanced premium controls */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="h-10 w-10 p-0 rounded-full bg-black/20 backdrop-blur-md border-0 hover:bg-black/30"
                      onClick={() => setIsImageFullscreen(true)}
                    >
                      <Maximize2 className="w-4 h-4 text-white" />
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="h-10 w-10 p-0 rounded-full bg-black/20 backdrop-blur-md border-0 hover:bg-black/30"
                      onClick={() => setView360Active(!view360Active)}
                    >
                      <RefreshCw className={`w-4 h-4 text-white ${view360Active ? 'animate-spin' : ''}`} />
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="h-10 w-10 p-0 rounded-full bg-black/20 backdrop-blur-md border-0 hover:bg-black/30"
                      onClick={() => setShowARView(true)}
                    >
                      <Layers3 className="w-4 h-4 text-white" />
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="h-10 w-10 p-0 rounded-full bg-black/20 backdrop-blur-md border-0 hover:bg-black/30"
                      onClick={() => setShowVideoDemo(true)}
                    >
                      <Play className="w-4 h-4 text-white" />
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="h-10 w-10 p-0 rounded-full bg-black/20 backdrop-blur-md border-0 hover:bg-black/30"
                      onClick={() => setShowPersonalization(true)}
                    >
                      <Target className="w-4 h-4 text-white" />
                    </Button>
                  </div>

                  {/* Premium badges with advanced indicators */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.rating >= 4.8 && (
                      <Badge className="bg-gradient-to-r from-apple-yellow to-apple-orange text-black shadow-lg animate-pulse">
                        <Crown className="w-3 h-3 mr-1" />
                        Bestseller
                      </Badge>
                    )}
                    {product.madeInIndia && (
                      <Badge className="bg-gradient-to-r from-apple-green to-emerald-600 text-white shadow-lg">
                        <Globe className="w-3 h-3 mr-1" />
                        Made in India
                      </Badge>
                    )}
                    {discountPercentage > 0 && (
                      <Badge className="bg-gradient-to-r from-apple-red to-pink-600 text-white shadow-lg">
                        <Tag className="w-3 h-3 mr-1" />
                        {discountPercentage}% OFF
                      </Badge>
                    )}
                    <Badge className="bg-gradient-to-r from-apple-purple to-blue-600 text-white shadow-lg">
                      <Brain className="w-3 h-3 mr-1" />
                      AI Recommended
                    </Badge>
                    <Badge className="bg-gradient-to-r from-green-500 to-apple-green text-white shadow-lg">
                      <Leaf className="w-3 h-3 mr-1" />
                      Eco-Friendly
                    </Badge>
                    {stockUrgency <= 10 && (
                      <Badge className="bg-gradient-to-r from-orange-500 to-apple-red text-white shadow-lg animate-bounce">
                        <Flame className="w-3 h-3 mr-1" />
                        Low Stock
                      </Badge>
                    )}
                    <Badge className="bg-gradient-to-r from-blue-500 to-apple-blue text-white shadow-lg">
                      <Activity className="w-3 h-3 mr-1" />
                      Fresh {freshnessMeter}%
                    </Badge>
                  </div>

                  {/* Image navigation arrows */}
                  {productImages.length > 1 && (
                    <>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute left-2 top-1/2 transform -translate-y-1/2 h-10 w-10 p-0 rounded-full bg-black/20 backdrop-blur-md border-0 hover:bg-black/30"
                        onClick={() => setSelectedImageIndex(Math.max(0, selectedImageIndex - 1))}
                        disabled={selectedImageIndex === 0}
                      >
                        <ArrowLeft className="w-4 h-4 text-white" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 h-10 w-10 p-0 rounded-full bg-black/20 backdrop-blur-md border-0 hover:bg-black/30"
                        onClick={() => setSelectedImageIndex(Math.min(productImages.length - 1, selectedImageIndex + 1))}
                        disabled={selectedImageIndex === productImages.length - 1}
                      >
                        <ArrowLeft className="w-4 h-4 text-white rotate-180" />
                      </Button>
                    </>
                  )}

                  {/* Image counter */}
                  <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-xs backdrop-blur-sm">
                    {selectedImageIndex + 1} / {productImages.length}
                  </div>
                </div>

                {/* Enhanced thumbnail strip */}
                <div className="p-4 border-t border-secondary">
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {productImages.map((image, index) => (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedImageIndex(index)}
                        className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-3 transition-all ${
                          index === selectedImageIndex 
                            ? 'border-apple-blue shadow-lg' 
                            : 'border-secondary hover:border-apple-blue/50'
                        }`}
                      >
                        <ImageWithFallback
                          src={image}
                          alt={`${product.name} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </motion.button>
                    ))}
                    
                    {/* 360° view button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setView360Active(!view360Active)}
                      className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 border-dashed border-apple-blue/50 flex items-center justify-center bg-apple-blue/10 hover:bg-apple-blue/20 transition-all"
                    >
                      <div className="text-center">
                        <RefreshCw className="w-5 h-5 text-apple-blue mx-auto mb-1" />
                        <span className="text-[10px] text-apple-blue font-bold">360°</span>
                      </div>
                    </motion.button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Product Info */}
            <Card className="apple-card">
              <CardContent className="p-6 space-y-6">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h2 className="font-black text-2xl tracking-tight leading-tight">{product.name}</h2>
                    <Badge className="bg-apple-green/10 text-apple-green border-apple-green/20">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Premium
                    </Badge>
                  </div>
                  <p className="text-apple-gray-6 font-medium leading-relaxed text-lg">{product.description}</p>
                </div>

                {/* Enhanced rating and premium trust signals */}
                <div className="space-y-4">
                  <div className="flex items-center gap-6 flex-wrap">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 fill-apple-yellow text-apple-yellow" />
                        <span className="font-black text-lg">{product.rating}</span>
                      </div>
                      <span className="text-apple-gray-6">({reviews.length} reviews)</span>
                    </div>
                    <div className="flex items-center gap-2 text-apple-green">
                      <TrendingUp className="w-4 h-4" />
                      <span className="font-bold text-sm">Trending {popularityTrend}</span>
                    </div>
                    <div className="flex items-center gap-2 text-apple-blue">
                      <Users className="w-4 h-4" />
                      <span className="font-bold text-sm">1.2k+ bought</span>
                    </div>
                    <div className="flex items-center gap-2 text-apple-purple">
                      <Brain className="w-4 h-4" />
                      <span className="font-bold text-sm">Expert Rating: {expertRating}/5</span>
                    </div>
                  </div>
                  
                  {/* Premium quality indicators */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-apple-green/10 rounded-lg border border-apple-green/20">
                      <div className="text-2xl font-black text-apple-green">{qualityScore}%</div>
                      <div className="text-xs text-apple-gray-6">Quality Score</div>
                    </div>
                    <div className="text-center p-3 bg-apple-blue/10 rounded-lg border border-apple-blue/20">
                      <div className="text-2xl font-black text-apple-blue">{freshnessMeter}%</div>
                      <div className="text-xs text-apple-gray-6">Freshness</div>
                    </div>
                    <div className="text-center p-3 bg-apple-purple/10 rounded-lg border border-apple-purple/20">
                      <div className="text-2xl font-black text-apple-purple">{sustainabilityScore}%</div>
                      <div className="text-xs text-apple-gray-6">Eco-Score</div>
                    </div>
                  </div>
                  
                  {/* AI Recommendations */}
                  <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Brain className="w-5 h-5 text-purple-500" />
                      <span className="font-bold text-purple-500">AI Insights</span>
                    </div>
                    <div className="space-y-2">
                      {aiRecommendations.slice(0, 2).map((rec, index) => (
                        <div key={index} className="text-sm text-apple-gray-6 flex items-start gap-2">
                          <Lightbulb className="w-3 h-3 text-purple-500 flex-shrink-0 mt-0.5" />
                          {rec}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Pricing section with savings */}
                <div className="space-y-3">
                  <div className="flex items-baseline gap-4">
                    <span className="font-black text-4xl text-apple-green">₹{currentPrice}</span>
                    {savings > 0 && (
                      <>
                        <span className="text-xl text-apple-gray-6 line-through">₹{product.price}</span>
                        <Badge className="bg-apple-red/10 text-apple-red border-apple-red/20">
                          Save ₹{savings}
                        </Badge>
                      </>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm">
                    <span className={`font-bold ${product.inStock ? 'text-apple-green' : 'text-apple-red'}`}>
                      {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
                    </span>
                    <span className="text-apple-gray-6">•</span>
                    <span className="text-apple-gray-6">Free delivery on orders above ₹499</span>
                  </div>

                  {/* Enhanced limited time offers */}
                  <div className="space-y-3">
                    <div className="bg-gradient-to-r from-apple-orange/10 to-apple-red/10 border border-apple-orange/20 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-apple-orange font-bold text-sm">
                        <Clock className="w-4 h-4" />
                        <span>Limited Time: Extra 5% off on first order!</span>
                      </div>
                    </div>
                    
                    {/* Price tracking and alerts */}
                    <div className="flex items-center justify-between text-sm">
                      <button
                        onClick={() => setShowPriceAlert(true)}
                        className="flex items-center gap-2 text-apple-blue hover:text-apple-blue/80 transition-colors"
                      >
                        <Bell className="w-4 h-4" />
                        <span>Set Price Alert</span>
                      </button>
                      <div className="flex items-center gap-2 text-apple-gray-6">
                        <BarChart3 className="w-4 h-4" />
                        <span>30-day avg: ₹{Math.round(priceHistory.reduce((sum, p) => sum + p.price, 0) / priceHistory.length)}</span>
                      </div>
                    </div>
                    
                    {/* Dynamic offers based on user behavior */}
                    <div className="bg-gradient-to-r from-apple-purple/10 to-pink-500/10 border border-apple-purple/20 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Gift className="w-4 h-4 text-apple-purple" />
                          <span className="font-bold text-apple-purple text-sm">Personalized Offer</span>
                        </div>
                        <Badge className="bg-apple-purple text-white text-xs">Just for you</Badge>
                      </div>
                      <p className="text-xs text-apple-gray-6 mt-1">
                        Buy 2 get 10% off + Free premium packaging
                      </p>
                    </div>
                  </div>
                </div>

                {/* Product variants */}
                {variants.length > 1 && (
                  <div className="space-y-3">
                    <label className="font-bold">Choose Variant</label>
                    <div className="grid grid-cols-3 gap-3">
                      {variants.map((variant) => (
                        <motion.button
                          key={variant.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSelectedVariant(variant)}
                          className={`p-3 rounded-lg border-2 text-left transition-all ${
                            selectedVariant?.id === variant.id
                              ? 'border-apple-blue bg-apple-blue/10'
                              : 'border-secondary hover:border-apple-blue/50'
                          }`}
                        >
                          <div className="font-bold text-sm">{variant.name}</div>
                          <div className="text-xs text-apple-gray-6">₹{variant.price}</div>
                          {!variant.inStock && (
                            <div className="text-xs text-apple-red">Out of Stock</div>
                          )}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size selector */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="font-bold">Size</label>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-apple-blue"
                      onClick={() => setShowSizeGuide(true)}
                    >
                      <Ruler className="w-4 h-4 mr-1" />
                      Size Guide
                    </Button>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {sizes.map((size) => (
                      <motion.button
                        key={size}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedSize(size)}
                        className={`p-3 rounded-lg border-2 text-center font-bold transition-all ${
                          selectedSize === size
                            ? 'border-apple-blue bg-apple-blue/10 text-apple-blue'
                            : 'border-secondary hover:border-apple-blue/50'
                        }`}
                      >
                        {size}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Premium features grid */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-secondary">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-apple-green/20 flex items-center justify-center">
                      <Truck className="w-4 h-4 text-apple-green" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">Free Delivery</div>
                      <div className="text-xs text-apple-gray-6">On orders ₹499+</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-apple-blue/20 flex items-center justify-center">
                      <RotateCcw className="w-4 h-4 text-apple-blue" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">Easy Returns</div>
                      <div className="text-xs text-apple-gray-6">7 day return</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-apple-purple/20 flex items-center justify-center">
                      <Shield className="w-4 h-4 text-apple-purple" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">Secure Payment</div>
                      <div className="text-xs text-apple-gray-6">256-bit SSL</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-apple-orange/20 flex items-center justify-center">
                      <Award className="w-4 h-4 text-apple-orange" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">Quality Assured</div>
                      <div className="text-xs text-apple-gray-6">Authentic products</div>
                    </div>
                  </div>
                </div>

                {/* Enhanced Quantity Selector */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="font-bold">Quantity</label>
                    <span className="text-sm text-apple-gray-6">
                      {cartItem && `${cartItem.quantity} already in cart`}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-secondary rounded-xl overflow-hidden">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-12 w-12 p-0 rounded-none hover:bg-apple-blue/10"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        disabled={quantity <= 1}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <div className="w-16 h-12 flex items-center justify-center bg-background border-x border-secondary">
                        <span className="font-black text-lg">{quantity}</span>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-12 w-12 p-0 rounded-none hover:bg-apple-blue/10"
                        onClick={() => setQuantity(quantity + 1)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    {/* Quick quantity buttons */}
                    <div className="flex gap-2">
                      {[1, 2, 5, 10].map((qty) => (
                        <Button
                          key={qty}
                          size="sm"
                          variant="outline"
                          className={`h-8 w-8 p-0 text-xs ${quantity === qty ? 'bg-apple-blue text-white' : ''}`}
                          onClick={() => setQuantity(qty)}
                        >
                          {qty}
                        </Button>
                      ))}
                    </div>
                  </div>
                  
                  {/* Bulk pricing */}
                  <div className="bg-apple-blue/5 border border-apple-blue/20 rounded-lg p-3">
                    <div className="text-sm font-bold text-apple-blue mb-2">Bulk Pricing Available</div>
                    <div className="text-xs text-apple-gray-6 space-y-1">
                      <div>Buy 3+ items: 5% off each</div>
                      <div>Buy 5+ items: 10% off each</div>
                      <div>Buy 10+ items: 15% off each</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Action Buttons */}
            <div className="space-y-4">
              {/* Primary actions */}
              <div className="grid grid-cols-2 gap-4">
                <Button
                  size="lg"
                  variant="outline"
                  className="apple-button border-2 border-apple-blue text-apple-blue hover:bg-apple-blue/10 h-14 text-lg font-bold"
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                >
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Buy Now
                  </div>
                </Button>
                <Button
                  size="lg"
                  className={`apple-button transition-all duration-300 h-14 text-lg font-bold ${
                    isAddingToCart 
                      ? 'bg-apple-green hover:bg-apple-green' 
                      : 'bg-apple-blue hover:bg-apple-blue/90'
                  }`}
                  onClick={handleAddToCart}
                  disabled={!product.inStock || isAddingToCart}
                >
                  <motion.div
                    className="flex items-center gap-2"
                    animate={isAddingToCart ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    {isAddingToCart ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <ShoppingCart className="w-5 h-5" />
                    )}
                    {isAddingToCart ? 'Added!' : 'Add to Cart'}
                  </motion.div>
                </Button>
              </div>

              {/* Enhanced secondary actions with premium features */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <Button
                  variant="outline"
                  className="apple-button flex items-center gap-2"
                  onClick={toggleFavorite}
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-apple-red text-apple-red' : ''}`} />
                  Wishlist
                </Button>
                <Button
                  variant="outline"
                  className="apple-button flex items-center gap-2"
                  onClick={() => setShowCompare(!showCompare)}
                >
                  <GitCompare className="w-4 h-4" />
                  Compare
                </Button>
              </div>
              
              <div className="grid grid-cols-3 gap-3 mb-4">
                <Button
                  variant="outline"
                  className="apple-button flex items-center gap-2"
                  onClick={handleShare}
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>
                <Button
                  variant="outline"
                  className="apple-button flex items-center gap-2"
                  onClick={() => setShowARView(true)}
                >
                  <Layers3 className="w-4 h-4" />
                  AR View
                </Button>
                <Button
                  variant="outline"
                  className="apple-button flex items-center gap-2"
                  onClick={() => setShowExpertConsult(true)}
                >
                  <UserCheck className="w-4 h-4" />
                  Expert
                </Button>
              </div>
              
              {/* Advanced options */}
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  className="apple-button flex items-center gap-2"
                  onClick={() => setShowLiveChat(true)}
                >
                  <MessageCircle className="w-4 h-4" />
                  Live Chat
                </Button>
                <Button
                  variant="outline"
                  className="apple-button flex items-center gap-2"
                  onClick={() => setShowSustainabilityInfo(true)}
                >
                  <Leaf className="w-4 h-4" />
                  Eco Info
                </Button>
              </div>

              {/* Premium Financial Options */}
              <div className="space-y-4">
                {/* EMI Option */}
                <div className="bg-gradient-to-r from-apple-purple/10 to-apple-blue/10 border border-apple-purple/20 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-apple-purple" />
                      <div>
                        <div className="font-bold">EMI Available</div>
                        <div className="text-sm text-apple-gray-6">Starting ₹{Math.round(currentPrice / 12)}/month</div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-apple-purple"
                      onClick={() => setShowEMICalculator(true)}
                    >
                      <Calculator className="w-4 h-4 mr-1" />
                      Calculate
                    </Button>
                  </div>
                </div>
                
                {/* Pay Later Options */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-apple-green/10 border border-apple-green/20 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-apple-green" />
                      <span className="font-bold text-sm">Pay in 15 days</span>
                    </div>
                    <p className="text-xs text-apple-gray-6">0% interest for first purchase</p>
                  </div>
                  <div className="bg-apple-blue/10 border border-apple-blue/20 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-4 h-4 text-apple-blue" />
                      <span className="font-bold text-sm">Price Protection</span>
                    </div>
                    <p className="text-xs text-apple-gray-6">We'll match lower prices</p>
                  </div>
                </div>
                
                {/* Subscription Option */}
                <div className="bg-gradient-to-r from-apple-orange/10 to-apple-yellow/10 border border-apple-orange/20 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Repeat className="w-5 h-5 text-apple-orange" />
                      <div>
                        <div className="font-bold">Subscribe & Save 15%</div>
                        <div className="text-sm text-apple-gray-6">Delivered every 30 days</div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-apple-orange"
                      onClick={() => setShowInstallmentPlan(true)}
                    >
                      <Settings className="w-4 h-4 mr-1" />
                      Setup
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Gamification & Social Features */}
            <Card className="apple-card">
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-apple-purple/20 flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-apple-purple" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Purchase Rewards</h3>
                    <p className="text-sm text-apple-gray-6">Earn points and unlock benefits</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Points earning */}
                  <div className="bg-apple-blue/10 border border-apple-blue/20 rounded-lg p-4 text-center">
                    <div className="text-2xl font-black text-apple-blue mb-1">
                      {Math.floor(currentPrice * 0.1)}
                    </div>
                    <div className="text-xs text-apple-gray-6">Points you'll earn</div>
                  </div>
                  
                  {/* Streak bonus */}
                  <div className="bg-apple-orange/10 border border-apple-orange/20 rounded-lg p-4 text-center">
                    <div className="text-2xl font-black text-apple-orange mb-1">
                      {user.streakDays || 0}
                    </div>
                    <div className="text-xs text-apple-gray-6">Day streak bonus</div>
                  </div>
                </div>

                {/* Social proof widgets */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-apple-gray-6">Friends who bought this</span>
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-r from-apple-blue to-apple-purple border-2 border-background"></div>
                      ))}
                      <div className="w-6 h-6 rounded-full bg-apple-gray-4 border-2 border-background flex items-center justify-center">
                        <span className="text-xs">+5</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-apple-green/10 border border-apple-green/20 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4 text-apple-green" />
                      <span className="font-bold">Buy with friends and save 5% more!</span>
                    </div>
                    <Button size="sm" variant="outline" className="mt-2 text-apple-green border-apple-green/30">
                      <Share2 className="w-3 h-3 mr-1" />
                      Invite Friends
                    </Button>
                  </div>
                </div>

                {/* Achievement unlock preview */}
                <div className="bg-gradient-to-r from-apple-yellow/10 to-apple-orange/10 border border-apple-yellow/20 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <Crown className="w-8 h-8 text-apple-yellow" />
                    <div className="flex-1">
                      <div className="font-bold text-sm">Unlock Achievement</div>
                      <div className="text-xs text-apple-gray-6">"Spice Explorer" - Buy 5 different spices</div>
                      <Progress value={60} className="mt-2 h-2" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Delivery Information */}
            <Card className="apple-card">
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-apple-blue/20 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-apple-blue" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Delivery Options</h3>
                    <p className="text-sm text-apple-gray-6">Choose your preferred delivery method</p>
                  </div>
                </div>

                {/* Pincode checker */}
                <div className="space-y-3">
                  <label className="font-bold">Check delivery availability</label>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <input
                        type="text"
                        placeholder="Enter pincode"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        className="w-full px-4 py-3 border border-secondary rounded-lg bg-input-background focus:border-apple-blue focus:outline-none"
                        maxLength={6}
                      />
                    </div>
                    <Button
                      onClick={() => checkPincodeDelivery(pincode)}
                      disabled={pincode.length !== 6}
                      className="apple-button"
                    >
                      Check
                    </Button>
                  </div>
                  {deliveryAvailable !== null && (
                    <div className={`text-sm font-medium ${deliveryAvailable ? 'text-apple-green' : 'text-apple-red'}`}>
                      {deliveryAvailable ? '✓ Delivery available to this pincode' : '✗ Delivery not available to this pincode'}
                    </div>
                  )}
                </div>

                {/* Delivery options */}
                <div className="space-y-3">
                  <label className="font-bold">Delivery Speed</label>
                  <div className="space-y-3">
                    {deliveryOptions.map((option) => {
                      const Icon = option.icon;
                      return (
                        <motion.div
                          key={option.id}
                          whileHover={{ scale: 1.02 }}
                          onClick={() => setSelectedDeliveryOption(option)}
                          className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                            selectedDeliveryOption?.id === option.id
                              ? 'border-apple-blue bg-apple-blue/5'
                              : 'border-secondary hover:border-apple-blue/50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-apple-blue/20 flex items-center justify-center">
                                <Icon className="w-4 h-4 text-apple-blue" />
                              </div>
                              <div>
                                <div className="font-bold">{option.name}</div>
                                <div className="text-sm text-apple-gray-6">{option.description}</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold">{option.price === 0 ? 'FREE' : `₹${option.price}`}</div>
                              <div className="text-sm text-apple-gray-6">{option.time}</div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Additional delivery info */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-secondary">
                  <div className="text-center">
                    <div className="w-8 h-8 rounded-full bg-apple-green/20 flex items-center justify-center mx-auto mb-2">
                      <CheckCircle className="w-4 h-4 text-apple-green" />
                    </div>
                    <div className="text-sm font-bold">Cash on Delivery</div>
                    <div className="text-xs text-apple-gray-6">Available</div>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-8 rounded-full bg-apple-blue/20 flex items-center justify-center mx-auto mb-2">
                      <Package className="w-4 h-4 text-apple-blue" />
                    </div>
                    <div className="text-sm font-bold">Secure Packaging</div>
                    <div className="text-xs text-apple-gray-6">Damage protected</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Detailed Tabs */}
            <Card className="apple-card">
              <CardContent className="p-0">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid w-full grid-cols-4 bg-transparent border-b border-secondary rounded-none">
                    <TabsTrigger value="overview" className="rounded-none border-b-2 border-transparent data-[state=active]:border-apple-blue data-[state=active]:bg-apple-blue/5">
                      <div className="flex items-center gap-2">
                        <Info className="w-4 h-4" />
                        Overview
                      </div>
                    </TabsTrigger>
                    <TabsTrigger value="reviews" className="rounded-none border-b-2 border-transparent data-[state=active]:border-apple-blue data-[state=active]:bg-apple-blue/5">
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4" />
                        Reviews ({reviews.length})
                      </div>
                    </TabsTrigger>
                    <TabsTrigger value="specs" className="rounded-none border-b-2 border-transparent data-[state=active]:border-apple-blue data-[state=active]:bg-apple-blue/5">
                      <div className="flex items-center gap-2">
                        <Package className="w-4 h-4" />
                        Specifications
                      </div>
                    </TabsTrigger>
                    <TabsTrigger value="qna" className="rounded-none border-b-2 border-transparent data-[state=active]:border-apple-blue data-[state=active]:bg-apple-blue/5">
                      <div className="flex items-center gap-2">
                        <HelpCircle className="w-4 h-4" />
                        Q&A ({qnaData.length})
                      </div>
                    </TabsTrigger>
                  </TabsList>
                
                  <TabsContent value="overview" className="p-6 space-y-6">
                    {/* Enhanced product story */}
                    <div>
                      <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-apple-yellow" />
                        Product Story
                      </h3>
                      <div className="space-y-4">
                        <p className="text-apple-gray-6 leading-relaxed text-lg">
                          {product.description} This authentic {product.category.toLowerCase()} represents generations of traditional knowledge passed down through families in rural India.
                        </p>
                        <p className="text-apple-gray-6 leading-relaxed">
                          Sourced directly from certified organic farms in Erode, Tamil Nadu, this premium product maintains the highest standards of purity and authenticity. Each batch is carefully processed using traditional stone-grinding methods that preserve the natural oils and nutrients.
                        </p>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    {/* Key benefits */}
                    <div>
                      <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <Award className="w-5 h-5 text-apple-green" />
                        Key Benefits
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-apple-green/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <CheckCircle className="w-4 h-4 text-apple-green" />
                            </div>
                            <div>
                              <div className="font-bold">100% Organic & Pure</div>
                              <div className="text-sm text-apple-gray-6">No chemicals, pesticides, or artificial additives</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-apple-blue/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <CheckCircle className="w-4 h-4 text-apple-blue" />
                            </div>
                            <div>
                              <div className="font-bold">Traditional Processing</div>
                              <div className="text-sm text-apple-gray-6">Stone-ground using age-old methods</div>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-apple-orange/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <CheckCircle className="w-4 h-4 text-apple-orange" />
                            </div>
                            <div>
                              <div className="font-bold">Premium Quality</div>
                              <div className="text-sm text-apple-gray-6">Highest curcumin content (5.2%)</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-apple-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <CheckCircle className="w-4 h-4 text-apple-purple" />
                            </div>
                            <div>
                              <div className="font-bold">Certified Authentic</div>
                              <div className="text-sm text-apple-gray-6">Made in India certification</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Usage instructions */}
                    <div>
                      <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <Palette className="w-5 h-5 text-apple-purple" />
                        How to Use
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center p-4 border border-secondary rounded-lg">
                          <div className="w-12 h-12 rounded-full bg-apple-blue/20 flex items-center justify-center mx-auto mb-3">
                            <span className="font-black text-apple-blue">1</span>
                          </div>
                          <div className="font-bold mb-2">Cooking</div>
                          <div className="text-sm text-apple-gray-6">Add 1-2 tsp to curries, dal, and vegetables for authentic flavor</div>
                        </div>
                        <div className="text-center p-4 border border-secondary rounded-lg">
                          <div className="w-12 h-12 rounded-full bg-apple-green/20 flex items-center justify-center mx-auto mb-3">
                            <span className="font-black text-apple-green">2</span>
                          </div>
                          <div className="font-bold mb-2">Health Drink</div>
                          <div className="text-sm text-apple-gray-6">Mix 1 tsp in warm milk or water for daily wellness</div>
                        </div>
                        <div className="text-center p-4 border border-secondary rounded-lg">
                          <div className="w-12 h-12 rounded-full bg-apple-orange/20 flex items-center justify-center mx-auto mb-3">
                            <span className="font-black text-apple-orange">3</span>
                          </div>
                          <div className="font-bold mb-2">Skincare</div>
                          <div className="text-sm text-apple-gray-6">Mix with honey for natural face mask applications</div>
                        </div>
                      </div>
                    </div>

                    {/* Storage instructions */}
                    <div className="bg-apple-yellow/5 border border-apple-yellow/20 rounded-lg p-4">
                      <h4 className="font-bold text-apple-yellow mb-2 flex items-center gap-2">
                        <Info className="w-4 h-4" />
                        Storage Instructions
                      </h4>
                      <ul className="text-sm text-apple-gray-6 space-y-1">
                        <li>• Store in a cool, dry place away from direct sunlight</li>
                        <li>• Keep in an airtight container after opening</li>
                        <li>• Use within 18 months for best quality</li>
                        <li>• Avoid exposure to moisture</li>
                      </ul>
                    </div>
                  </TabsContent>
                
                  <TabsContent value="reviews" className="p-6 space-y-6">
                    {/* Enhanced Rating Summary */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="text-5xl font-black mb-2 text-apple-yellow">{averageRating.toFixed(1)}</div>
                        <div className="flex items-center justify-center gap-1 mb-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-5 h-5 ${
                                star <= averageRating 
                                  ? 'fill-apple-yellow text-apple-yellow' 
                                  : 'text-apple-gray-4'
                              }`}
                            />
                          ))}
                        </div>
                        <div className="text-sm text-apple-gray-6 font-bold">{reviews.length} Total Reviews</div>
                        <div className="text-xs text-apple-gray-6">
                          {Math.round((reviews.filter(r => r.recommend).length / reviews.length) * 100)}% would recommend
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <h4 className="font-bold">Rating Breakdown</h4>
                        {ratingDistribution.map(({ rating, count, percentage }) => (
                          <div key={rating} className="flex items-center gap-3">
                            <span className="w-12 text-sm font-medium">{rating} ★</span>
                            <div className="flex-1 bg-secondary rounded-full h-3 overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${percentage}%` }}
                                transition={{ duration: 0.8, delay: rating * 0.1 }}
                                className="bg-gradient-to-r from-apple-yellow to-apple-orange h-3 rounded-full"
                              />
                            </div>
                            <span className="w-8 text-sm text-apple-gray-6 font-medium">{count}</span>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-bold">Review Highlights</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-apple-green"></div>
                            <span>Quality: {Math.round(Math.random() * 20 + 80)}%</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-apple-blue"></div>
                            <span>Value: {Math.round(Math.random() * 20 + 75)}%</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-apple-orange"></div>
                            <span>Delivery: {Math.round(Math.random() * 20 + 85)}%</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-apple-purple"></div>
                            <span>Packaging: {Math.round(Math.random() * 20 + 90)}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    {/* Advanced filter and search options */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg">Customer Reviews</h3>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                          className="text-apple-blue"
                        >
                          <Filter className="w-4 h-4 mr-1" />
                          Advanced Filters
                        </Button>
                      </div>
                      
                      {/* Smart search with voice input */}
                      <div className="space-y-3">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-apple-gray-6 w-4 h-4" />
                          <input
                            type="text"
                            placeholder="Search reviews by keyword, sentiment, or product feature..."
                            value={reviewSearch}
                            onChange={(e) => setReviewSearch(e.target.value)}
                            className="w-full pl-10 pr-12 py-3 border border-secondary rounded-lg bg-input-background focus:border-apple-blue focus:outline-none"
                          />
                          <Button
                            size="sm"
                            variant="ghost"
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                            onClick={() => setVoiceSearchActive(!voiceSearchActive)}
                          >
                            <Mic className={`w-4 h-4 ${voiceSearchActive ? 'text-apple-red animate-pulse' : 'text-apple-gray-6'}`} />
                          </Button>
                        </div>
                        
                        {/* Quick filter chips */}
                        <div className="flex gap-2 overflow-x-auto">
                          {['Most Helpful', 'Verified Only', 'With Photos', 'Recent', 'Critical', 'Positive'].map((filter) => (
                            <Badge
                              key={filter}
                              variant="outline"
                              className="cursor-pointer hover:bg-apple-blue hover:text-white transition-colors whitespace-nowrap"
                            >
                              {filter}
                            </Badge>
                          ))}
                        </div>
                        
                        {showAdvancedFilters && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="border border-secondary rounded-lg p-4 space-y-4"
                          >
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="text-sm font-medium mb-2 block">Rating Range</label>
                                <Slider 
                                  defaultValue={[1, 5]} 
                                  max={5} 
                                  min={1} 
                                  step={1}
                                  className="w-full"
                                />
                              </div>
                              <div>
                                <label className="text-sm font-medium mb-2 block">Review Date</label>
                                <select className="w-full px-3 py-2 border border-secondary rounded-lg bg-input-background text-sm">
                                  <option>Any time</option>
                                  <option>Last week</option>
                                  <option>Last month</option>
                                  <option>Last 3 months</option>
                                  <option>Last year</option>
                                </select>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-3 gap-4">
                              <div>
                                <label className="text-sm font-medium mb-2 block">Purchase Size</label>
                                <select className="w-full px-3 py-2 border border-secondary rounded-lg bg-input-background text-sm">
                                  <option>All sizes</option>
                                  <option>250g</option>
                                  <option>500g</option>
                                  <option>1kg</option>
                                  <option>2kg</option>
                                </select>
                              </div>
                              <div>
                                <label className="text-sm font-medium mb-2 block">Reviewer Type</label>
                                <select className="w-full px-3 py-2 border border-secondary rounded-lg bg-input-background text-sm">
                                  <option>All reviewers</option>
                                  <option>Verified buyers</option>
                                  <option>Repeat customers</option>
                                  <option>First-time buyers</option>
                                </select>
                              </div>
                              <div>
                                <label className="text-sm font-medium mb-2 block">Sort by</label>
                                <select className="w-full px-3 py-2 border border-secondary rounded-lg bg-input-background text-sm">
                                  <option>Most Helpful</option>
                                  <option>Newest First</option>
                                  <option>Oldest First</option>
                                  <option>Highest Rating</option>
                                  <option>Lowest Rating</option>
                                  <option>Most Detailed</option>
                                </select>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>
                    
                    {/* Enhanced Individual Reviews */}
                    <div className="space-y-6">
                      {reviews.map((review) => (
                        <motion.div 
                          key={review.id} 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="border border-secondary rounded-xl p-6 hover:shadow-lg transition-shadow"
                        >
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <div className="flex items-center gap-3 mb-2">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-apple-blue to-apple-purple flex items-center justify-center text-white font-bold">
                                  {review.userName.charAt(0)}
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-bold">{review.userName}</span>
                                    {review.verified && (
                                      <Badge className="bg-apple-green/20 text-apple-green text-xs">
                                        <Verified className="w-3 h-3 mr-1" />
                                        Verified Purchase
                                      </Badge>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-3 text-xs text-apple-gray-6">
                                    <span>{review.date.toLocaleDateString()}</span>
                                    {review.size && <span>Size: {review.size}</span>}
                                    {review.variant && <span>Variant: {review.variant}</span>}
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 mb-3">
                                <div className="flex items-center gap-1">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                      key={star}
                                      className={`w-4 h-4 ${
                                        star <= review.rating 
                                          ? 'fill-apple-yellow text-apple-yellow' 
                                          : 'text-apple-gray-4'
                                      }`}
                                    />
                                  ))}
                                </div>
                                {review.recommend && (
                                  <Badge className="bg-apple-green/10 text-apple-green text-xs">
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Recommends
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <h4 className="font-bold mb-3">{review.title}</h4>
                          <p className="text-apple-gray-6 leading-relaxed mb-4">
                            {review.comment}
                          </p>

                          {/* Pros and Cons */}
                          {(review.pros || review.cons) && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                              {review.pros && review.pros.length > 0 && (
                                <div>
                                  <h5 className="font-bold text-apple-green text-sm mb-2 flex items-center gap-1">
                                    <ThumbsUp className="w-3 h-3" />
                                    Pros
                                  </h5>
                                  <ul className="space-y-1">
                                    {review.pros.map((pro, index) => (
                                      <li key={index} className="text-sm text-apple-gray-6 flex items-center gap-2">
                                        <CheckCircle className="w-3 h-3 text-apple-green flex-shrink-0" />
                                        {pro}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {review.cons && review.cons.length > 0 && (
                                <div>
                                  <h5 className="font-bold text-apple-red text-sm mb-2 flex items-center gap-1">
                                    <ThumbsDown className="w-3 h-3" />
                                    Cons
                                  </h5>
                                  <ul className="space-y-1">
                                    {review.cons.map((con, index) => (
                                      <li key={index} className="text-sm text-apple-gray-6 flex items-center gap-2">
                                        <AlertTriangle className="w-3 h-3 text-apple-red flex-shrink-0" />
                                        {con}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          )}
                          
                          {review.images && (
                            <div className="flex gap-3 mb-4 overflow-x-auto">
                              {review.images.map((image, index) => (
                                <div key={index} className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border border-secondary">
                                  <ImageWithFallback
                                    src={image}
                                    alt={`Review image ${index + 1}`}
                                    className="w-full h-full object-cover hover:scale-110 transition-transform cursor-pointer"
                                  />
                                </div>
                              ))}
                            </div>
                          )}
                          
                          <div className="flex items-center justify-between pt-4 border-t border-secondary">
                            <div className="flex items-center gap-4">
                              <motion.button 
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center gap-2 text-sm text-apple-gray-6 hover:text-apple-blue transition-colors"
                              >
                                <ThumbsUp className="w-4 h-4" />
                                Helpful ({review.helpful})
                              </motion.button>
                              <motion.button 
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center gap-2 text-sm text-apple-gray-6 hover:text-apple-blue transition-colors"
                              >
                                <MessageCircle className="w-4 h-4" />
                                Reply
                              </motion.button>
                            </div>
                            <Button variant="ghost" size="sm" className="text-apple-gray-6 hover:text-apple-blue">
                              <Share2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Write a review CTA */}
                    <div className="bg-gradient-to-r from-apple-blue/10 to-apple-purple/10 border border-apple-blue/20 rounded-xl p-6 text-center">
                      <h4 className="font-bold text-lg mb-2">Share Your Experience</h4>
                      <p className="text-apple-gray-6 mb-4">Help other customers by writing a detailed review</p>
                      <Button className="apple-button bg-apple-blue hover:bg-apple-blue/90">
                        <Star className="w-4 h-4 mr-2" />
                        Write a Review
                      </Button>
                    </div>
                  </TabsContent>
                
                  <TabsContent value="specs" className="p-6 space-y-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-full bg-apple-purple/20 flex items-center justify-center">
                        <Package className="w-5 h-5 text-apple-purple" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">Product Specifications</h3>
                        <p className="text-sm text-apple-gray-6">Detailed technical information and features</p>
                      </div>
                    </div>

                    {specifications.map((section, sectionIndex) => (
                      <motion.div
                        key={sectionIndex}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: sectionIndex * 0.1 }}
                        className="space-y-4"
                      >
                        <h4 className="font-bold text-apple-blue border-b border-apple-blue/20 pb-2">
                          {section.category}
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {section.specs.map((spec, index) => (
                            <div key={index} className="bg-secondary/30 rounded-lg p-4 hover:bg-secondary/50 transition-colors">
                              <div className="text-sm text-apple-gray-6 font-medium mb-1">{spec.label}</div>
                              <div className="font-bold">{spec.value}</div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    ))}

                    {/* Additional certifications */}
                    <div className="bg-gradient-to-r from-apple-green/10 to-apple-blue/10 border border-apple-green/20 rounded-xl p-6">
                      <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <Award className="w-5 h-5 text-apple-green" />
                        Certifications & Awards
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className="w-12 h-12 rounded-full bg-apple-green/20 flex items-center justify-center mx-auto mb-2">
                            <CheckCircle className="w-6 h-6 text-apple-green" />
                          </div>
                          <div className="font-bold text-sm">Organic Certified</div>
                          <div className="text-xs text-apple-gray-6">OCAI Certified</div>
                        </div>
                        <div className="text-center">
                          <div className="w-12 h-12 rounded-full bg-apple-blue/20 flex items-center justify-center mx-auto mb-2">
                            <Globe className="w-6 h-6 text-apple-blue" />
                          </div>
                          <div className="font-bold text-sm">Made in India</div>
                          <div className="text-xs text-apple-gray-6">Government Certified</div>
                        </div>
                        <div className="text-center">
                          <div className="w-12 h-12 rounded-full bg-apple-orange/20 flex items-center justify-center mx-auto mb-2">
                            <Award className="w-6 h-6 text-apple-orange" />
                          </div>
                          <div className="font-bold text-sm">Quality Excellence</div>
                          <div className="text-xs text-apple-gray-6">ISO 22000:2018</div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="qna" className="p-6 space-y-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-full bg-apple-orange/20 flex items-center justify-center">
                        <HelpCircle className="w-5 h-5 text-apple-orange" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">Questions & Answers</h3>
                        <p className="text-sm text-apple-gray-6">Get answers to common questions about this product</p>
                      </div>
                    </div>

                    {/* Ask a question section */}
                    <div className="bg-gradient-to-r from-apple-blue/10 to-apple-purple/10 border border-apple-blue/20 rounded-xl p-6">
                      <h4 className="font-bold mb-3">Have a question about this product?</h4>
                      <div className="space-y-3">
                        <textarea
                          placeholder="Type your question here..."
                          className="w-full px-4 py-3 border border-secondary rounded-lg bg-input-background focus:border-apple-blue focus:outline-none resize-none"
                          rows={3}
                        />
                        <Button className="apple-button bg-apple-blue hover:bg-apple-blue/90">
                          <HelpCircle className="w-4 h-4 mr-2" />
                          Ask Question
                        </Button>
                      </div>
                    </div>

                    {/* Q&A List */}
                    <div className="space-y-6">
                      {qnaData.map((qna) => (
                        <motion.div
                          key={qna.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="border border-secondary rounded-xl p-6 hover:shadow-lg transition-shadow"
                        >
                          <div className="space-y-4">
                            {/* Question */}
                            <div>
                              <div className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-full bg-apple-blue/20 flex items-center justify-center flex-shrink-0">
                                  <HelpCircle className="w-4 h-4 text-apple-blue" />
                                </div>
                                <div className="flex-1">
                                  <div className="font-bold text-apple-blue mb-1">Q: {qna.question}</div>
                                  <div className="text-xs text-apple-gray-6">
                                    Asked by {qna.askedBy} • {qna.date.toLocaleDateString()}
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Answer */}
                            <div className="ml-11">
                              <div className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-full bg-apple-green/20 flex items-center justify-center flex-shrink-0">
                                  <CheckCircle className="w-4 h-4 text-apple-green" />
                                </div>
                                <div className="flex-1">
                                  <div className="text-apple-gray-6 leading-relaxed mb-2">
                                    <span className="font-bold text-apple-green">A:</span> {qna.answer}
                                  </div>
                                  <div className="flex items-center gap-4 text-xs">
                                    <span className="text-apple-gray-6">
                                      Answered by {qna.answeredBy}
                                    </span>
                                    <button className="flex items-center gap-1 text-apple-gray-6 hover:text-apple-blue transition-colors">
                                      <ThumbsUp className="w-3 h-3" />
                                      Helpful ({qna.helpful})
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Browse more questions */}
                    <div className="text-center pt-4">
                      <Button variant="outline" className="apple-button">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View All Questions ({qnaData.length + 15} total)
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Enhanced Vendor Information */}
            <Card className="apple-card">
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-apple-blue to-apple-purple rounded-xl flex items-center justify-center">
                    <span className="font-black text-white text-xl">{product.vendor.charAt(0)}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-black text-lg">{product.vendor}</h3>
                      <Badge className="bg-apple-green/20 text-apple-green">
                        <Verified className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm mb-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-apple-yellow text-apple-yellow" />
                        <span className="font-bold">4.8</span>
                        <span className="text-apple-gray-6">Seller Rating</span>
                      </div>
                      <span className="text-apple-gray-6">•</span>
                      <span className="text-apple-gray-6">1.2k Products</span>
                      <span className="text-apple-gray-6">•</span>
                      <span className="text-apple-gray-6">Since 1947</span>
                    </div>
                    <p className="text-sm text-apple-gray-6 leading-relaxed">
                      Family-owned business specializing in authentic Indian spices and traditional products. 
                      Trusted by over 50,000 customers worldwide.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 py-4 border-y border-secondary">
                  <div className="text-center">
                    <div className="font-black text-2xl text-apple-green">98%</div>
                    <div className="text-xs text-apple-gray-6">Positive Reviews</div>
                  </div>
                  <div className="text-center">
                    <div className="font-black text-2xl text-apple-blue">24h</div>
                    <div className="text-xs text-apple-gray-6">Avg. Ship Time</div>
                  </div>
                  <div className="text-center">
                    <div className="font-black text-2xl text-apple-orange">1M+</div>
                    <div className="text-xs text-apple-gray-6">Items Sold</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" className="apple-button">
                    <Package className="w-4 h-4 mr-2" />
                    View Store
                  </Button>
                  <Button variant="outline" className="apple-button">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Contact Seller
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* AI-Powered Personalized Recommendations */}
            <Card className="apple-card">
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Personalized for You</h3>
                    <p className="text-sm text-apple-gray-6">AI-curated based on your preferences</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Perfect match indicator */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm">Perfect Match Score</span>
                      <span className="text-2xl font-black text-apple-green">95%</span>
                    </div>
                    <Progress value={95} className="h-3" />
                    <div className="text-xs text-apple-gray-6">
                      Based on your purchase history and preferences
                    </div>
                  </div>

                  {/* Taste profile match */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm">Taste Profile Match</span>
                      <span className="text-2xl font-black text-apple-blue">92%</span>
                    </div>
                    <Progress value={92} className="h-3" />
                    <div className="text-xs text-apple-gray-6">
                      Matches your spice intensity preference
                    </div>
                  </div>
                </div>

                {/* Smart usage suggestions */}
                <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-lg p-4">
                  <h4 className="font-bold text-sm mb-3 flex items-center gap-2">
                    <Wand2 className="w-4 h-4 text-blue-500" />
                    Smart Suggestions
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="w-3 h-3 text-yellow-500 flex-shrink-0 mt-0.5" />
                      <span>Perfect for your weekly dal recipe</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Lightbulb className="w-3 h-3 text-yellow-500 flex-shrink-0 mt-0.5" />
                      <span>Pairs well with your recent cumin purchase</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Lightbulb className="w-3 h-3 text-yellow-500 flex-shrink-0 mt-0.5" />
                      <span>Optimal quantity for 2-person household</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Lightbulb className="w-3 h-3 text-yellow-500 flex-shrink-0 mt-0.5" />
                      <span>Best before your next grocery trip</span>
                    </div>
                  </div>
                </div>

                {/* Reorder prediction */}
                <div className="flex items-center justify-between p-4 bg-apple-orange/10 border border-apple-orange/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-apple-orange" />
                    <div>
                      <div className="font-bold text-sm">Smart Reorder</div>
                      <div className="text-xs text-apple-gray-6">You'll likely need more in 25 days</div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="text-apple-orange border-apple-orange/30">
                    <Bell className="w-3 h-3 mr-1" />
                    Remind Me
                  </Button>
                </div>

                {/* Price prediction */}
                <div className="flex items-center justify-between p-4 bg-apple-purple/10 border border-apple-purple/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 text-apple-purple" />
                    <div>
                      <div className="font-bold text-sm">Price Forecast</div>
                      <div className="text-xs text-apple-gray-6">Expected to increase by 3% next month</div>
                    </div>
                  </div>
                  <Badge className="bg-apple-purple/20 text-apple-purple">
                    Buy Now to Save
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Related Products */}
            <Card className="apple-card">
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg">You might also like</h3>
                    <p className="text-sm text-apple-gray-6">Customers who bought this item also bought</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-apple-blue">
                    View All
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {relatedProducts.map((relatedProduct) => (
                    <motion.div
                      key={relatedProduct.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="border border-secondary rounded-lg p-3 cursor-pointer hover:shadow-lg transition-shadow"
                    >
                      <div className="aspect-square rounded-lg overflow-hidden mb-3 relative">
                        <ImageWithFallback
                          src={relatedProduct.image}
                          alt={relatedProduct.name}
                          className="w-full h-full object-cover"
                        />
                        {relatedProduct.discount && (
                          <Badge className="absolute top-2 left-2 bg-apple-red text-white text-xs">
                            {relatedProduct.discount}% OFF
                          </Badge>
                        )}
                      </div>
                      <h4 className="font-bold text-sm mb-1 line-clamp-2">{relatedProduct.name}</h4>
                      <div className="flex items-center gap-1 mb-2">
                        <Star className="w-3 h-3 fill-apple-yellow text-apple-yellow" />
                        <span className="text-xs font-bold">{relatedProduct.rating}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-black text-sm">₹{relatedProduct.price}</span>
                          {relatedProduct.discount && (
                            <span className="text-xs text-apple-gray-6 line-through ml-1">
                              ₹{Math.round(relatedProduct.price * (1 + relatedProduct.discount / 100))}
                            </span>
                          )}
                        </div>
                        <Button size="sm" variant="outline" className="h-7 w-7 p-0">
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recently Viewed */}
            <Card className="apple-card">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Recently Viewed</h3>
                <div className="flex gap-3 overflow-x-auto">
                  {relatedProducts.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex-shrink-0 w-20 text-center">
                      <div className="w-20 h-20 rounded-lg overflow-hidden mb-2 border border-secondary">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-apple-gray-6 line-clamp-2">{item.name}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>

        {/* Enhanced Full-screen image modal with premium features */}
        <AnimatePresence>
          {isImageFullscreen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
              onClick={() => setIsImageFullscreen(false)}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="relative max-w-6xl max-h-[95vh] w-full h-full flex items-center justify-center p-4"
                onClick={(e) => e.stopPropagation()}
              >
                <ImageWithFallback
                  src={productImages[selectedImageIndex]}
                  alt={product.name}
                  className="max-w-full max-h-full object-contain"
                />
                
                {/* Enhanced controls */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20 h-10 w-10 p-0 rounded-full"
                    onClick={() => setShowARView(true)}
                  >
                    <Layers3 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20 h-10 w-10 p-0 rounded-full"
                    onClick={() => setIsImageFullscreen(false)}
                  >
                    ✕
                  </Button>
                </div>
                
                {/* Image navigation */}
                {productImages.length > 1 && (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:bg-white/20 h-12 w-12 p-0 rounded-full"
                      onClick={() => setSelectedImageIndex(Math.max(0, selectedImageIndex - 1))}
                      disabled={selectedImageIndex === 0}
                    >
                      <ArrowLeft className="w-6 h-6" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:bg-white/20 h-12 w-12 p-0 rounded-full"
                      onClick={() => setSelectedImageIndex(Math.min(productImages.length - 1, selectedImageIndex + 1))}
                      disabled={selectedImageIndex === productImages.length - 1}
                    >
                      <ArrowLeft className="w-6 h-6 rotate-180" />
                    </Button>
                  </>
                )}
                
                {/* Image info */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm">
                  {selectedImageIndex + 1} of {productImages.length}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AR View Modal */}
        <AnimatePresence>
          {showARView && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-50 flex items-center justify-center"
              onClick={() => setShowARView(false)}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="relative w-full h-full flex flex-col items-center justify-center p-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center text-white mb-8">
                  <Layers3 className="w-16 h-16 mx-auto mb-4 text-apple-blue" />
                  <h3 className="text-2xl font-bold mb-2">AR View</h3>
                  <p className="text-white/80">Place this product in your space using augmented reality</p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
                  <Scan className="w-12 h-12 mx-auto mb-4 text-apple-blue animate-pulse" />
                  <h4 className="text-white font-bold mb-2">Scanning environment...</h4>
                  <p className="text-white/80 text-sm">Point your device camera at a flat surface</p>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-4 right-4 text-white hover:bg-white/20"
                  onClick={() => setShowARView(false)}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Video Demo Modal */}
        <AnimatePresence>
          {showVideoDemo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
              onClick={() => setShowVideoDemo(false)}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="relative bg-black rounded-2xl overflow-hidden max-w-4xl w-full mx-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="aspect-video bg-gradient-to-br from-apple-blue/20 to-apple-purple/20 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Play className="w-20 h-20 mx-auto mb-4 text-apple-blue" />
                    <h3 className="text-xl font-bold mb-2">Product Demo Video</h3>
                    <p className="text-white/80">Learn about this product's features and usage</p>
                    <Button className="mt-4 bg-apple-blue hover:bg-apple-blue/90">
                      <Play className="w-4 h-4 mr-2" />
                      Play Video
                    </Button>
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-4 right-4 text-white hover:bg-white/20"
                  onClick={() => setShowVideoDemo(false)}
                >
                  ✕
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Expert Consultation Modal */}
        <AnimatePresence>
          {showExpertConsult && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
              onClick={() => setShowExpertConsult(false)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-background rounded-2xl p-6 max-w-md w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center mb-6">
                  <UserCheck className="w-12 h-12 mx-auto mb-4 text-apple-blue" />
                  <h3 className="text-xl font-bold mb-2">Expert Consultation</h3>
                  <p className="text-apple-gray-6">Get personalized advice from our product experts</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 border border-secondary rounded-lg">
                    <Video className="w-5 h-5 text-apple-blue" />
                    <div>
                      <div className="font-bold text-sm">Video Call</div>
                      <div className="text-xs text-apple-gray-6">15 min consultation</div>
                    </div>
                    <Button size="sm" className="ml-auto">Book</Button>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 border border-secondary rounded-lg">
                    <MessageCircle className="w-5 h-5 text-apple-green" />
                    <div>
                      <div className="font-bold text-sm">Live Chat</div>
                      <div className="text-xs text-apple-gray-6">Instant support</div>
                    </div>
                    <Button size="sm" variant="outline" className="ml-auto">Start</Button>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 border border-secondary rounded-lg">
                    <Mic className="w-5 h-5 text-apple-orange" />
                    <div>
                      <div className="font-bold text-sm">Voice Call</div>
                      <div className="text-xs text-apple-gray-6">Phone consultation</div>
                    </div>
                    <Button size="sm" variant="outline" className="ml-auto">Call</Button>
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-4 right-4"
                  onClick={() => setShowExpertConsult(false)}
                >
                  ✕
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sustainability Info Modal */}
        <AnimatePresence>
          {showSustainabilityInfo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
              onClick={() => setShowSustainabilityInfo(false)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-background rounded-2xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center mb-6">
                  <Leaf className="w-12 h-12 mx-auto mb-4 text-apple-green" />
                  <h3 className="text-xl font-bold mb-2">Sustainability Report</h3>
                  <p className="text-apple-gray-6">Environmental impact and eco-friendly practices</p>
                </div>
                
                <div className="space-y-6">
                  {/* Carbon Footprint */}
                  <div>
                    <h4 className="font-bold mb-3 flex items-center gap-2">
                      <TreePine className="w-4 h-4 text-apple-green" />
                      Carbon Footprint
                    </h4>
                    <div className="bg-apple-green/10 border border-apple-green/20 rounded-lg p-4">
                      <div className="text-2xl font-black text-apple-green mb-1">{carbonFootprint}</div>
                      <div className="text-sm text-apple-gray-6">15% lower than industry average</div>
                    </div>
                  </div>
                  
                  {/* Sustainability Score */}
                  <div>
                    <h4 className="font-bold mb-3 flex items-center gap-2">
                      <Award className="w-4 h-4 text-apple-blue" />
                      Eco Score
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Overall Rating</span>
                        <span className="font-bold text-apple-blue">{sustainabilityScore}/100</span>
                      </div>
                      <Progress value={sustainabilityScore} className="h-2" />
                    </div>
                  </div>
                  
                  {/* Certifications */}
                  <div>
                    <h4 className="font-bold mb-3">Certifications</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="text-center p-3 border border-secondary rounded-lg">
                        <Recycle className="w-6 h-6 mx-auto mb-2 text-apple-green" />
                        <div className="text-xs font-bold">100% Recyclable</div>
                      </div>
                      <div className="text-center p-3 border border-secondary rounded-lg">
                        <Leaf className="w-6 h-6 mx-auto mb-2 text-apple-blue" />
                        <div className="text-xs font-bold">Organic Certified</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-4 right-4"
                  onClick={() => setShowSustainabilityInfo(false)}
                >
                  ✕
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Live Chat Modal */}
        <AnimatePresence>
          {showLiveChat && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 flex items-end justify-end p-4"
              onClick={() => setShowLiveChat(false)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 100 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 100 }}
                className="bg-background rounded-t-2xl w-80 h-96 flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-4 border-b border-secondary flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-apple-green flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">Live Support</div>
                      <div className="text-xs text-apple-green">● Online</div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowLiveChat(false)}
                  >
                    ✕
                  </Button>
                </div>
                
                <div className="flex-1 p-4 space-y-3 overflow-y-auto">
                  <div className="bg-apple-blue/10 rounded-lg p-3 max-w-[80%]">
                    <div className="text-sm">Hi! I'm here to help you with any questions about this product. What would you like to know?</div>
                    <div className="text-xs text-apple-gray-6 mt-1">Support Agent • Now</div>
                  </div>
                </div>
                
                <div className="p-4 border-t border-secondary">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Type your message..."
                      className="flex-1 px-3 py-2 border border-secondary rounded-lg bg-input-background text-sm"
                    />
                    <Button size="sm">Send</Button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Price Alert Modal */}
        <AnimatePresence>
          {showPriceAlert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
              onClick={() => setShowPriceAlert(false)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-background rounded-2xl p-6 max-w-md w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center mb-6">
                  <Bell className="w-12 h-12 mx-auto mb-4 text-apple-orange" />
                  <h3 className="text-xl font-bold mb-2">Price Drop Alert</h3>
                  <p className="text-apple-gray-6">Get notified when the price drops</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Target Price</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-apple-gray-6">₹</span>
                      <input
                        type="number"
                        placeholder={currentPrice.toString()}
                        className="w-full pl-8 pr-4 py-3 border border-secondary rounded-lg bg-input-background"
                      />
                    </div>
                    <div className="text-xs text-apple-gray-6 mt-1">
                      Current price: ₹{currentPrice}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Notification Method</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked />
                        <span className="text-sm">Email notification</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" />
                        <span className="text-sm">SMS notification</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked />
                        <span className="text-sm">Push notification</span>
                      </label>
                    </div>
                  </div>
                  
                  <Button className="w-full apple-button">
                    <Bell className="w-4 h-4 mr-2" />
                    Set Price Alert
                  </Button>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-4 right-4"
                  onClick={() => setShowPriceAlert(false)}
                >
                  ✕
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}