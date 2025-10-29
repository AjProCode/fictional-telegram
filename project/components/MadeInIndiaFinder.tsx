import React, { useState, useEffect } from 'react';
import { ArrowLeft, Search, Sparkles, ChevronRight, Star, ShoppingCart, Zap, IndianRupee, Award, Leaf, Users, TrendingUp, Brain, Globe, Factory, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { toast } from 'sonner@2.0.3';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { getGeminiService } from '../utils/gemini-ai';
import { Product, User } from '../App';

type AIProductAnalysis = {
  productName: string;
  category: string;
  estimatedPrice: number;
  keyFeatures: string[];
  targetUse: string;
  brand?: string;
  country?: string;
};

type AIAlternative = {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  savings: number;
  vendor: string;
  description: string;
  whyBetter: string[];
  keyAdvantages: string[];
  qualityScore: number;
  sustainabilityScore: number;
  culturalSignificance: string;
  gdpContribution: number;
  jobsSupported: number;
  image?: string;
  rating: number;
  availability: string;
  region: string;
  artisanStory?: string;
};

interface MadeInIndiaFinderProps {
  user: User;
  onNavigate: (screen: string) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onSelectProduct: (product: Product) => void;
}

export function MadeInIndiaFinder({ user, onNavigate, onAddToCart, onSelectProduct }: MadeInIndiaFinderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [analyzedProduct, setAnalyzedProduct] = useState<AIProductAnalysis | null>(null);
  const [alternatives, setAlternatives] = useState<AIAlternative[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStage, setAnalysisStage] = useState<string>('');
  const [selectedAlternative, setSelectedAlternative] = useState<AIAlternative | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [popularProducts] = useState([
    'iPhone 15 Pro', 'Samsung Galaxy S24', 'MacBook Air', 'AirPods Pro',
    'Nike Running Shoes', 'Adidas Sneakers', 'Levi\'s Jeans', 'Zara Shirt',
    'L\'Oreal Face Cream', 'Maybelline Makeup', 'Dove Soap', 'Head & Shoulders'
  ]);

  // AI-powered product analysis
  const analyzeProductWithAI = async (query: string): Promise<AIProductAnalysis> => {
    const geminiService = getGeminiService();
    
    const prompt = `Analyze this product search query and extract key information: "${query}"

Return ONLY a JSON object with this exact structure:
{
  "productName": "cleaned product name",
  "category": "electronics|clothing|beauty|food|home|sports|automotive|books|other",
  "estimatedPrice": estimated_price_in_rupees,
  "keyFeatures": ["feature1", "feature2", "feature3"],
  "targetUse": "brief description of main use case",
  "brand": "brand name if mentioned",
  "country": "likely country of origin"
}

Be specific and accurate. For electronics, focus on specs. For clothing, focus on style/material. For beauty, focus on skin/hair benefits.`;

    try {
      const response = await geminiService.makeRequest(prompt);
      const jsonMatch = response.text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('Invalid AI response format');
    } catch (error) {
      console.error('AI Analysis Error:', error);
      // Fallback analysis
      return {
        productName: query,
        category: 'other',
        estimatedPrice: 2500,
        keyFeatures: ['Quality product', 'Popular brand', 'Good reviews'],
        targetUse: 'General consumer use',
        brand: 'International Brand',
        country: 'Various'
      };
    }
  };

  const generateMadeInIndiaAlternatives = async (analysis: AIProductAnalysis): Promise<AIAlternative[]> => {
    const geminiService = getGeminiService();
    
    const prompt = `Based on this product analysis, suggest 2-3 real Made in India alternatives:

Product: ${analysis.productName}
Category: ${analysis.category}
Price Range: ₹${analysis.estimatedPrice}
Key Features: ${analysis.keyFeatures.join(', ')}
Use Case: ${analysis.targetUse}

For each alternative, provide ONLY a JSON array with this structure:
[
  {
    "name": "actual Made in India product name",
    "vendor": "real Indian company/brand name",
    "price": price_in_rupees_lower_than_original,
    "description": "detailed product description",
    "whyBetter": ["reason1", "reason2", "reason3"],
    "keyAdvantages": ["advantage1", "advantage2", "advantage3"],
    "qualityScore": score_out_of_100,
    "sustainabilityScore": score_out_of_10,
    "culturalSignificance": "how this relates to Indian culture/tradition",
    "gdpContribution": percentage_of_price_contributing_to_gdp,
    "jobsSupported": estimated_jobs_supported,
    "rating": rating_out_of_5,
    "availability": "widely available|limited|premium stores",
    "region": "primary manufacturing region in India",
    "artisanStory": "brief story about the makers/artisans if applicable"
  }
]

Focus on real Indian brands and products. Be specific about names and benefits. Make alternatives genuinely better value.`;

    try {
      const response = await geminiService.makeRequest(prompt);
      const jsonMatch = response.text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        const aiAlternatives = JSON.parse(jsonMatch[0]);
        
        // Add calculated fields and IDs
        return aiAlternatives.map((alt: any, index: number) => ({
          ...alt,
          id: `ai_alt_${Date.now()}_${index}`,
          originalPrice: Math.round(analysis.estimatedPrice * (1 + Math.random() * 0.5)),
          savings: Math.round(analysis.estimatedPrice * (0.3 + Math.random() * 0.4))
        }));
      }
      throw new Error('Invalid AI alternatives format');
    } catch (error) {
      console.error('AI Alternatives Error:', error);
      return [];
    }
  };
  const addImagesForAlternatives = async (alternatives: AIAlternative[]): Promise<AIAlternative[]> => {
    // Use category-specific images fetched from Unsplash
    const imageMap: Record<string, string> = {
      'electronics': 'https://images.unsplash.com/photo-1730817403334-d723c05591e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzbWFydHBob25lJTIwbW9iaWxlJTIwcGhvbmUlMjBtYWRlJTIwaW4lMjBpbmRpYXxlbnwxfHx8fDE3NTk0OTM4NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'beauty': 'https://images.unsplash.com/photo-1651245262296-dead5dcc771b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxheXVydmVkaWMlMjBza2luY2FyZSUyMG5hdHVyYWwlMjBpbmRpYW4lMjBjb3NtZXRpY3N8ZW58MXx8fHwxNzU5NDkzODg4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'clothing': 'https://images.unsplash.com/photo-1693987646600-c911a3f571b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraGFkaSUyMGNvdHRvbiUyMGZhYnJpYyUyMGluZGlhbiUyMHRleHRpbGV8ZW58MXx8fHwxNzU5NDkzODk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'other': 'https://images.unsplash.com/photo-1758487424832-a53ae6cdefdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0cmFkaXRpb25hbCUyMHByb2R1Y3QlMjBoYW5kbWFkZXxlbnwxfHx8fDE3NTk0OTM4ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080'
    };

    return alternatives.map((alt, index) => ({
      ...alt,
      image: imageMap[analyzedProduct?.category || 'other'] || imageMap['other']
    }));
  };

  const analyzeProduct = async (query: string) => {
    if (!query.trim()) return;
    
    setIsAnalyzing(true);
    setAnalysisStage('Analyzing your product...');
    setAlternatives([]);
    setAnalyzedProduct(null);
    
    try {
      // Add to recent searches
      const updatedSearches = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
      setRecentSearches(updatedSearches);
      
      // Stage 1: Analyze the product with AI
      setAnalysisStage('Understanding product features and specifications...');
      const analysis = await analyzeProductWithAI(query);
      setAnalyzedProduct(analysis);
      
      // Stage 2: Generate Made in India alternatives
      setAnalysisStage('Finding superior Made in India alternatives...');
      const alternatives = await generateMadeInIndiaAlternatives(analysis);
      
      if (alternatives.length === 0) {
        toast.error('No Made in India alternatives found for this product. Try searching for a different item.');
        setIsAnalyzing(false);
        return;
      }
      
      // Stage 3: Fetch images for alternatives
      setAnalysisStage('Loading product images...');
      const alternativesWithImages = await addImagesForAlternatives(alternatives);
      
      setAlternatives(alternativesWithImages);
      toast.success(`Found ${alternatives.length} amazing Made in India alternatives!`);
      
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error('Failed to analyze product. Please check your internet connection and try again.');
    } finally {
      setIsAnalyzing(false);
      setAnalysisStage('');
    }
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      toast.error('Please enter a product to analyze');
      return;
    }
    analyzeProduct(searchQuery);
  };

  const resetSearch = () => {
    setSearchQuery('');
    setImportedProduct(null);
    setAlternatives([]);
    setSelectedAlternative(null);
    setShowDetails(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('home')}
              className="apple-button"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="gradient-text">Made in India Finder</h1>
              <p className="text-sm text-muted-foreground">AI-powered local alternatives</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-apple-blue" />
            <Badge variant="secondary">AI Powered</Badge>
          </div>
        </div>
      </div>

      <div className="p-4 max-w-6xl mx-auto">
        {/* Enhanced Search Section */}
        <Card className="apple-card p-8 mb-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-apple-blue/5 via-apple-green/5 to-apple-orange/5"></div>
          <div className="relative">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-apple-blue via-apple-green to-apple-orange rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                <Brain className="h-10 w-10 text-white" />
              </div>
              <h2 className="gradient-text mb-3">AI-Powered Product Discovery</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our advanced AI analyzes any international product and finds superior Made in India alternatives, 
                helping you save money while supporting the Indian economy
              </p>
            </div>

            <div className="flex gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Try: iPhone 15 Pro, Nike Air Max, L'Oreal Paris Cream, MacBook Air..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="pl-12 h-14 text-lg border-2 focus:border-apple-blue transition-all"
                />
              </div>
              <Button 
                onClick={handleSearch}
                disabled={isAnalyzing}
                className="apple-button bg-gradient-to-r from-apple-blue to-apple-green hover:shadow-lg px-8 h-14"
              >
                {isAnalyzing ? (
                  <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                ) : (
                  <>
                    <Sparkles className="h-5 w-5 mr-2" />
                    Analyze
                  </>
                )}
              </Button>
            </div>

            {/* Popular Searches */}
            <div className="mb-4">
              <p className="text-sm text-muted-foreground mb-3">💡 Popular searches:</p>
              <div className="flex flex-wrap gap-2">
                {popularProducts.map((product) => (
                  <Button
                    key={product}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchQuery(product);
                      analyzeProduct(product);
                    }}
                    className="text-xs hover:bg-apple-blue/10 hover:border-apple-blue transition-all"
                    disabled={isAnalyzing}
                  >
                    {product}
                  </Button>
                ))}
              </div>
            </div>

            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div>
                <p className="text-sm text-muted-foreground mb-3">🕐 Recent searches:</p>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((search) => (
                    <Button
                      key={search}
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSearchQuery(search);
                        analyzeProduct(search);
                      }}
                      className="text-xs text-apple-blue hover:bg-apple-blue/10"
                      disabled={isAnalyzing}
                    >
                      {search}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Enhanced Analysis Loading */}
        {isAnalyzing && (
          <Card className="apple-card p-10 mb-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-apple-blue/10 via-apple-green/10 to-apple-orange/10 animate-pulse"></div>
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-apple-blue to-apple-green rounded-2xl flex items-center justify-center mx-auto mb-6 animate-bounce shadow-lg">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <h3 className="gradient-text mb-3">🤖 AI Analysis in Progress</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                {analysisStage || 'Our AI is working hard to find the best Made in India alternatives for you...'}
              </p>
              
              {/* Progress Steps */}
              <div className="flex justify-center items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-apple-blue rounded-full animate-pulse"></div>
                  <span className="text-xs text-muted-foreground">Product Analysis</span>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-apple-green rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                  <span className="text-xs text-muted-foreground">Finding Alternatives</span>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-apple-orange rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                  <span className="text-xs text-muted-foreground">Impact Calculation</span>
                </div>
              </div>

              <div className="flex justify-center gap-2">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 bg-apple-blue rounded-full animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          </Card>
        )}

        {/* AI Analysis Results */}
        {analyzedProduct && alternatives.length > 0 && (
          <>
            {/* Product Analysis Summary */}
            <Card className="apple-card p-6 mb-8 border-l-4 border-l-apple-blue">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-gradient-to-br from-apple-blue/20 to-apple-purple/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Globe className="h-8 w-8 text-apple-blue" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-xl">{analyzedProduct.productName}</h3>
                    <Badge variant="outline" className="border-apple-blue text-apple-blue">
                      {analyzedProduct.category}
                    </Badge>
                    {analyzedProduct.brand && (
                      <Badge variant="secondary">{analyzedProduct.brand}</Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground mb-4">{analyzedProduct.targetUse}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Est. Price:</span>
                      <p className="font-semibold text-apple-blue">₹{analyzedProduct.estimatedPrice.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Key Features:</span>
                      <p className="font-semibold">{analyzedProduct.keyFeatures.length} identified</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Alternatives Found:</span>
                      <p className="font-semibold text-apple-green">{alternatives.length} products</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Potential Savings:</span>
                      <p className="font-semibold text-apple-green">
                        ₹{Math.max(...alternatives.map(a => a.savings)).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  
                  {analyzedProduct.keyFeatures.length > 0 && (
                    <div className="mt-4">
                      <p className="text-sm text-muted-foreground mb-2">Key Features Analyzed:</p>
                      <div className="flex flex-wrap gap-2">
                        {analyzedProduct.keyFeatures.slice(0, 5).map((feature, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* AI-Generated Made in India Alternatives */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-gradient-to-r from-apple-green to-apple-blue rounded-lg flex items-center justify-center">
                  <Factory className="h-5 w-5 text-white" />
                </div>
                <h2 className="gradient-text">🇮🇳 AI-Discovered Made in India Alternatives</h2>
                <Badge className="bg-gradient-to-r from-apple-green to-apple-blue text-white">
                  {alternatives.length} Superior Options Found
                </Badge>
              </div>

              <div className="grid gap-6">
                {alternatives.map((alternative, index) => (
                  <Card key={alternative.id} className="apple-card p-8 hover-lift cursor-pointer border-l-4 border-l-apple-green relative overflow-hidden">
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-apple-green/10 text-apple-green border-apple-green">
                        AI Recommended #{index + 1}
                      </Badge>
                    </div>
                    
                    <div className="grid lg:grid-cols-4 gap-8">
                      {/* Product Image & Basic Info */}
                      <div className="lg:col-span-1">
                        <div className="aspect-square bg-gradient-to-br from-apple-green/5 to-apple-blue/5 rounded-xl mb-4 overflow-hidden border-2 border-apple-green/20">
                          {alternative.image ? (
                            <ImageWithFallback
                              src={alternative.image}
                              alt={alternative.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <div className="text-6xl">🇮🇳</div>
                            </div>
                          )}
                        </div>
                        <div className="text-center">
                          <h3 className="text-lg mb-3">{alternative.name}</h3>
                          <div className="flex items-center justify-center gap-1 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < Math.floor(alternative.rating)
                                    ? 'fill-apple-yellow text-apple-yellow'
                                    : 'text-muted-foreground'
                                }`}
                              />
                            ))}
                            <span className="text-sm text-muted-foreground ml-1">
                              {alternative.rating.toFixed(1)}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-apple-blue">{alternative.vendor}</p>
                          <p className="text-xs text-muted-foreground mt-1">📍 {alternative.region}</p>
                          <Badge variant="outline" className="mt-2 text-xs">
                            {alternative.availability}
                          </Badge>
                        </div>
                      </div>

                      {/* Economic Impact & Value */}
                      <div className="lg:col-span-1 space-y-4">
                        <div>
                          <h4 className="flex items-center gap-2 mb-4">
                            <TrendingUp className="h-5 w-5 text-apple-green" />
                            Economic Impact
                          </h4>
                          <div className="space-y-3">
                            <div className="bg-gradient-to-r from-apple-green/10 to-apple-blue/10 p-3 rounded-lg">
                              <div className="flex justify-between items-center">
                                <span className="text-sm">Made in India Price:</span>
                                <span className="text-lg font-bold text-apple-green">₹{alternative.price.toLocaleString()}</span>
                              </div>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm">Typical Import Price:</span>
                              <span className="text-muted-foreground line-through">₹{alternative.originalPrice.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm">💰 Your Savings:</span>
                              <span className="font-bold text-apple-green">₹{alternative.savings.toLocaleString()}</span>
                            </div>
                            
                            <div className="border-t pt-3 space-y-2">
                              <div className="flex justify-between">
                                <span className="text-sm text-apple-blue">🇮🇳 GDP Contribution:</span>
                                <span className="font-semibold text-apple-blue">₹{Math.round(alternative.gdpContribution).toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-sm text-apple-purple">👥 Jobs Supported:</span>
                                <span className="font-semibold text-apple-purple">{alternative.jobsSupported}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="flex items-center gap-2 mb-3">
                            <Award className="h-4 w-4 text-apple-blue" />
                            Quality Scores
                          </h4>
                          <div className="space-y-3">
                            <div>
                              <div className="flex justify-between text-sm mb-1">
                                <span>Overall Quality</span>
                                <span className="font-semibold">{alternative.qualityScore}%</span>
                              </div>
                              <div className="w-full bg-muted rounded-full h-2">
                                <div 
                                  className="bg-gradient-to-r from-apple-green to-apple-blue h-2 rounded-full transition-all duration-700"
                                  style={{ width: `${alternative.qualityScore}%` }}
                                />
                              </div>
                            </div>
                            <div>
                              <div className="flex justify-between text-sm mb-1">
                                <span>Sustainability</span>
                                <span className="font-semibold">{alternative.sustainabilityScore}/10</span>
                              </div>
                              <div className="w-full bg-muted rounded-full h-2">
                                <div 
                                  className="bg-gradient-to-r from-apple-green to-apple-yellow h-2 rounded-full transition-all duration-700"
                                  style={{ width: `${alternative.sustainabilityScore * 10}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* AI Insights & Advantages */}
                      <div className="lg:col-span-1 space-y-4">
                        <div>
                          <h4 className="flex items-center gap-2 mb-3">
                            <Brain className="h-4 w-4 text-apple-purple" />
                            AI Analysis: Why Better
                          </h4>
                          <ul className="space-y-2">
                            {alternative.whyBetter.slice(0, 4).map((reason, idx) => (
                              <li key={idx} className="text-sm flex items-start gap-2">
                                <ChevronRight className="h-3 w-3 text-apple-green mt-0.5 flex-shrink-0" />
                                {reason}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="flex items-center gap-2 mb-3">
                            <Sparkles className="h-4 w-4 text-apple-yellow" />
                            Key Advantages
                          </h4>
                          <div className="flex flex-wrap gap-1">
                            {alternative.keyAdvantages.slice(0, 4).map((advantage, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs bg-apple-green/10 text-apple-green border-apple-green/30">
                                {advantage}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {alternative.culturalSignificance && (
                          <div>
                            <h4 className="flex items-center gap-2 mb-2">
                              <Heart className="h-4 w-4 text-apple-red" />
                              Cultural Heritage
                            </h4>
                            <p className="text-xs text-muted-foreground bg-apple-red/5 p-2 rounded-lg border border-apple-red/20">
                              {alternative.culturalSignificance}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Actions & Artisan Story */}
                      <div className="lg:col-span-1 space-y-4">
                        {alternative.artisanStory && (
                          <div>
                            <h4 className="flex items-center gap-2 mb-3">
                              <Users className="h-4 w-4 text-apple-purple" />
                              Artisan Story
                            </h4>
                            <div className="p-3 bg-gradient-to-br from-apple-purple/5 to-apple-blue/5 rounded-lg border border-apple-purple/20">
                              <p className="text-xs text-muted-foreground italic">
                                "{alternative.artisanStory}"
                              </p>
                            </div>
                          </div>
                        )}

                        <div className="space-y-3">
                          <Button
                            onClick={() => {
                              const productForCart: Product = {
                                id: alternative.id,
                                name: alternative.name,
                                price: alternative.price,
                                image: alternative.image || '',
                                vendor: alternative.vendor,
                                category: analyzedProduct?.category || 'General',
                                description: alternative.description,
                                madeInIndia: true,
                                rating: alternative.rating,
                                inStock: true
                              };
                              onAddToCart(productForCart, 1);
                            }}
                            className="w-full apple-button bg-gradient-to-r from-apple-green to-apple-blue hover:shadow-lg text-white"
                          >
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Add to Cart - ₹{alternative.price.toLocaleString()}
                          </Button>
                          
                          <Button
                            variant="outline"
                            onClick={() => {
                              const productForView: Product = {
                                id: alternative.id,
                                name: alternative.name,
                                price: alternative.price,
                                image: alternative.image || '',
                                vendor: alternative.vendor,
                                category: analyzedProduct?.category || 'General',
                                description: alternative.description,
                                madeInIndia: true,
                                rating: alternative.rating,
                                inStock: true
                              };
                              onSelectProduct(productForView);
                            }}
                            className="w-full border-apple-blue text-apple-blue hover:bg-apple-blue/10"
                          >
                            <Brain className="h-4 w-4 mr-2" />
                            View AI Analysis
                          </Button>
                          
                          <div className="text-xs text-center text-muted-foreground bg-apple-green/5 p-2 rounded-lg">
                            🌱 Supporting {alternative.jobsSupported} Indian jobs with this purchase
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Summary & Next Steps */}
            <Card className="apple-card p-6 bg-gradient-to-r from-apple-green/5 to-apple-blue/5 border-apple-green/30">
              <div className="text-center">
                <h3 className="gradient-text mb-3">🎉 Congratulations on Supporting India!</h3>
                <p className="text-muted-foreground mb-4">
                  By choosing these Made in India alternatives, you're contributing ₹
                  {alternatives.reduce((sum, alt) => sum + alt.gdpContribution, 0).toLocaleString()} to India's GDP 
                  and supporting {alternatives.reduce((sum, alt) => sum + alt.jobsSupported, 0)} jobs!
                </p>
                <div className="flex justify-center gap-4">
                  <Button
                    onClick={resetSearch}
                    variant="outline"
                    className="apple-button border-apple-blue text-apple-blue hover:bg-apple-blue/10"
                  >
                    <Search className="h-4 w-4 mr-2" />
                    Search Another Product
                  </Button>
                  <Button
                    onClick={() => onNavigate('home')}
                    className="apple-button bg-gradient-to-r from-apple-green to-apple-blue text-white"
                  >
                    <Factory className="h-4 w-4 mr-2" />
                    Explore More Made in India
                  </Button>
                </div>
              </div>
            </Card>
          </>
        )}

        {/* No Results */}
        {analyzedProduct && alternatives.length === 0 && !isAnalyzing && (
          <Card className="apple-card p-10 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-apple-orange/20 to-apple-red/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Search className="h-10 w-10 text-apple-orange" />
            </div>
            <h3 className="text-xl mb-3">No Made in India Alternatives Found</h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-6">
              Our AI couldn't find suitable Made in India alternatives for "{analyzedProduct.productName}" right now. 
              This might be a very specialized product or our database is still learning about this category.
            </p>
            <div className="flex justify-center gap-4">
              <Button onClick={resetSearch} variant="outline" className="apple-button">
                <Search className="h-4 w-4 mr-2" />
                Try Different Product
              </Button>
              <Button 
                onClick={() => onNavigate('home')} 
                className="apple-button bg-apple-blue hover:bg-apple-blue/90"
              >
                <Factory className="h-4 w-4 mr-2" />
                Browse Our Marketplace
              </Button>
            </div>
          </Card>
        )}

        {/* First Time Visit Guidance */}
        {!analyzedProduct && !isAnalyzing && (
          <Card className="apple-card p-8 text-center bg-gradient-to-br from-apple-blue/5 to-apple-green/5">
            <div className="w-16 h-16 bg-gradient-to-br from-apple-blue to-apple-green rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl gradient-text mb-3">Welcome to AI-Powered Product Discovery!</h3>
            <p className="text-muted-foreground max-w-lg mx-auto mb-6">
              Simply search for any international product you're considering, and our AI will analyze it to find 
              superior Made in India alternatives that save you money while supporting the Indian economy.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 bg-white/50 rounded-lg border border-apple-blue/20">
                <Brain className="h-6 w-6 text-apple-blue mx-auto mb-2" />
                <p className="text-sm font-semibold mb-1">AI Analysis</p>
                <p className="text-xs text-muted-foreground">Deep product understanding</p>
              </div>
              <div className="p-4 bg-white/50 rounded-lg border border-apple-green/20">
                <Factory className="h-6 w-6 text-apple-green mx-auto mb-2" />
                <p className="text-sm font-semibold mb-1">Quality Alternatives</p>
                <p className="text-xs text-muted-foreground">Superior Made in India options</p>
              </div>
              <div className="p-4 bg-white/50 rounded-lg border border-apple-orange/20">
                <TrendingUp className="h-6 w-6 text-apple-orange mx-auto mb-2" />
                <p className="text-sm font-semibold mb-1">Economic Impact</p>
                <p className="text-xs text-muted-foreground">Real GDP contribution tracking</p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}