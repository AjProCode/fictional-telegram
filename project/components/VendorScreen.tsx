import React, { useState, useMemo, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  ArrowLeft, 
  Star, 
  Clock, 
  Plus, 
  Minus, 
  ShoppingCart, 
  Search, 
  Filter, 
  SlidersHorizontal,
  Heart,
  Eye,
  Zap,
  TrendingUp
} from 'lucide-react';
import { Product, CartItem } from '../App';
import { motion, AnimatePresence } from 'motion/react';

interface VendorScreenProps {
  vendor: string;
  cart: CartItem[];
  onNavigate: (screen: 'home' | 'vendor' | 'cart' | 'bills' | 'orders' | 'profile' | 'chat') => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onSelectProduct?: (product: Product) => void;
}

const vendorData: Record<string, { name: string; description: string; rating: number; deliveryTime: string; products: Product[] }> = {
  spices_india: {
    name: 'Maharaja Spice House',
    description: 'Est. 1947. Authentic Indian spices sourced directly from spice gardens of Kerala & Gujarat. Family-owned business for 4 generations serving pure, chemical-free spices.',
    rating: 4.7,
    deliveryTime: '15-20 min',
    products: [
      {
        id: 'turmeric_powder',
        name: 'Organic Turmeric Powder (500g)',
        price: 110,
        image: 'https://images.unsplash.com/photo-1633881614907-8587c9b93c2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJtZXJpYyUyMHBvd2RlciUyMHNwaWNlcyUyMGluZGlhbnxlbnwxfHx8fDE3NTg4OTMxMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Maharaja Spice House',
        category: 'Spices',
        description: 'Pure organic turmeric powder with 5.2% curcumin content. Sourced from Erode farms, Tamil Nadu. Sun-dried and stone-ground.',
        madeInIndia: true,
        rating: 4.8,
        inStock: true
      },
      {
        id: 'cumin_seeds',
        name: 'Premium Jeera/Cumin Seeds (250g)',
        price: 135,
        image: 'https://images.unsplash.com/photo-1609324160773-7f3cfacc27ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdW1pbiUyMHNlZWRzJTIwc3BpY2V8ZW58MXx8fHwxNzU4ODA0OTkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Maharaja Spice House',
        category: 'Spices',
        description: 'Premium quality cumin seeds from Unjha, Gujarat. Machine cleaned, sorted. Rich in iron and aids digestion.',
        madeInIndia: true,
        rating: 4.7,
        inStock: true
      },
      {
        id: 'cardamom_pods',
        name: 'Green Cardamom Pods - Elaichi (100g)',
        price: 750,
        image: 'https://images.unsplash.com/photo-1592501054695-053ef5884468?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJkYW1vbSUyMHNwaWNlJTIwcG9kc3xlbnwxfHx8fDE3NTg4ODU2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Maharaja Spice House',
        category: 'Spices',
        description: 'Grade AAA green cardamom from Idukki hills, Kerala. Hand-picked pods with intense aroma. Queen of spices.',
        madeInIndia: true,
        rating: 4.9,
        inStock: true
      },
      {
        id: 'red_chili_powder',
        name: 'Kashmiri Red Chili Powder (500g)',
        price: 180,
        image: 'https://images.unsplash.com/photo-1700308234510-85bf5f51e135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBjaGlsaSUyMHBvd2RlcnxlbnwxfHx8fDE3NTg4MDUyNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Maharaja Spice House',
        category: 'Spices',
        description: 'Authentic Kashmiri chili powder. Rich deep red color with mild heat (1500 SHU). Perfect for vibrant curries.',
        madeInIndia: true,
        rating: 4.6,
        inStock: true
      },
      {
        id: 'garam_masala',
        name: 'House Special Garam Masala (200g)',
        price: 195,
        image: 'https://images.unsplash.com/photo-1633881614907-8587c9b93c2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJtZXJpYyUyMHBvd2RlciUyMHNwaWNlcyUyMGluZGlhbnxlbnwxfHx8fDE3NTg4OTMxMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Maharaja Spice House',
        category: 'Spices',
        description: 'Secret family recipe blend of 12 aromatic spices. Slow-roasted and ground fresh daily. No artificial flavors.',
        madeInIndia: true,
        rating: 4.8,
        inStock: true
      },
      {
        id: 'black_mustard_seeds',
        name: 'Black Mustard Seeds - Rai (250g)',
        price: 85,
        image: 'https://images.unsplash.com/photo-1609324160773-7f3cfacc27ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdW1pbiUyMHNlZWRzJTIwc3BpY2V8ZW58MXx8fHwxNzU4ODA0OTkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Maharaja Spice House',
        category: 'Spices',
        description: 'Premium black mustard seeds from Rajasthan. Essential for tempering. Rich in omega-3 fatty acids.',
        madeInIndia: true,
        rating: 4.5,
        inStock: true
      },
      {
        id: 'black_pepper_whole',
        name: 'Tellicherry Black Pepper (200g)',
        price: 420,
        image: 'https://images.unsplash.com/photo-1592501054695-053ef5884468?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJkYW1vbSUyMHNwaWNlJTIwcG9kc3xlbnwxfHx8fDE3NTg4ODU2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Maharaja Spice House',
        category: 'Spices',
        description: 'Premium Tellicherry black pepper from Kerala coast. Bold, aromatic with 4.5% piperine. King of spices.',
        madeInIndia: true,
        rating: 4.9,
        inStock: true
      },
      {
        id: 'coriander_seeds',
        name: 'Whole Coriander Seeds - Dhania (500g)',
        price: 95,
        image: 'https://images.unsplash.com/photo-1609324160773-7f3cfacc27ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdW1pbiUyMHNlZWRzJTIwc3BpY2V8ZW58MXx8fHwxNzU4ODA0OTkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Maharaja Spice House',
        category: 'Spices',
        description: 'Fresh whole coriander seeds from Madhya Pradesh. Sweet, citrusy flavor. Hand-picked and sun-dried.',
        madeInIndia: true,
        rating: 4.4,
        inStock: true
      }
    ]
  },
  handloom_textiles: {
    name: 'Bunkar Collective',
    description: 'Supporting 200+ weaver families across India. Traditional handwoven textiles preserving ancient Indian crafts while providing fair wages to artisans.',
    rating: 4.5,
    deliveryTime: '2-3 days',
    products: [
      {
        id: 'kanchipuram_saree',
        name: 'Kanchipuram Silk Saree - Royal Blue',
        price: 12500,
        image: 'https://images.unsplash.com/photo-1634351356743-05de62a4b80b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYW5jaGlwdXJhbSUyMHNpbGslMjBzYXJlZSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc1ODg5MzE0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Bunkar Collective',
        category: 'Ethnic Wear',
        description: 'Pure Kanchipuram silk saree with traditional gold zari work. Handwoven by master craftsmen. Takes 15 days to complete.',
        madeInIndia: true,
        rating: 4.9,
        inStock: true
      },
      {
        id: 'cotton_kurta_men',
        name: 'Handwoven Cotton Kurta - Men\'s',
        price: 950,
        image: 'https://images.unsplash.com/photo-1758278212585-c050f6ee5742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0ZXh0aWxlcyUyMGNsb3RoaW5nfGVufDF8fHx8MTc1ODg4NTU1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Bunkar Collective',
        category: 'Clothing',
        description: 'Pure handspun cotton kurta with khadi weaving from Gujarat. Breathable, comfortable. Available in sizes S-XXL.',
        madeInIndia: true,
        rating: 4.6,
        inStock: true
      },
      {
        id: 'banarasi_dupatta',
        name: 'Banarasi Silk Dupatta - Golden',
        price: 3200,
        image: 'https://images.unsplash.com/photo-1634351356743-05de62a4b80b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYW5jaGlwdXJhbSUyMHNpbGslMjBzYXJlZSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc1ODg5MzE0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Bunkar Collective',
        category: 'Accessories',
        description: 'Exquisite Banarasi silk dupatta with intricate brocade work. Handwoven in Varanasi using traditional techniques.',
        madeInIndia: true,
        rating: 4.7,
        inStock: true
      },
      {
        id: 'block_print_bedsheet',
        name: 'Rajasthani Block Print Bedsheet Set',
        price: 1650,
        image: 'https://images.unsplash.com/photo-1758278212585-c050f6ee5742?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0ZXh0aWxlcyUyMGNsb3RoaW5nfGVufDF8fHx8MTc1ODg4NTU1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Bunkar Collective',
        category: 'Home Textiles',
        description: 'Hand block printed cotton bedsheet set from Sanganer. Natural dyes, eco-friendly. Set includes 1 bedsheet + 2 pillowcovers.',
        madeInIndia: true,
        rating: 4.5,
        inStock: true
      },
      {
        id: 'pashmina_shawl',
        name: 'Kashmiri Pashmina Shawl - Pure',
        price: 4800,
        image: 'https://images.unsplash.com/photo-1634351356743-05de62a4b80b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYW5jaGlwdXJhbSUyMHNpbGslMjBzYXJlZSUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc1ODg5MzE0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Bunkar Collective',
        category: 'Accessories',
        description: 'Authentic Kashmiri pashmina from finest Changthang goat wool. Hand-embroidered paisley motifs. Ultra-soft and warm.',
        madeInIndia: true,
        rating: 4.8,
        inStock: true
      }
    ]
  },
  pottery_crafts: {
    name: 'Khurja Ceramics Co.',
    description: 'Hand-thrown pottery from Khurja, the ceramic capital of India. Established potter families creating functional art pieces using traditional glazing techniques passed down for generations.',
    rating: 4.6,
    deliveryTime: '1-2 days',
    products: [
      {
        id: 'terracotta_pot',
        name: 'Traditional Terracotta Cooking Pot (2L)',
        price: 280,
        image: 'https://images.unsplash.com/photo-1716876995651-1ff85b65a6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBoYW5kaWNyYWZ0cyUyMHBvdHRlcnl8ZW58MXx8fHwxNzU4ODQ3Njg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Khurja Ceramics Co.',
        category: 'Kitchenware',
        description: 'Handmade unglazed terracotta pot perfect for slow cooking. Enhances flavor naturally. Microwave and oven safe.',
        madeInIndia: true,
        rating: 4.7,
        inStock: true
      },
      {
        id: 'blue_pottery_vase',
        name: 'Jaipur Blue Pottery Decorative Vase',
        price: 850,
        image: 'https://images.unsplash.com/photo-1716876995651-1ff85b65a6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBoYW5kaWNyYWZ0cyUyMHBvdHRlcnl8ZW58MXx8fHwxNzU4ODQ3Njg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Khurja Ceramics Co.',
        category: 'Home Decor',
        description: 'Authentic Jaipur blue pottery with Persian-influenced designs. Lead-free ceramic with cobalt blue glaze. 8-inch height.',
        madeInIndia: true,
        rating: 4.8,
        inStock: true
      },
      {
        id: 'ceramic_dinner_set',
        name: 'Handpainted Ceramic Dinner Set (6 pieces)',
        price: 2400,
        image: 'https://images.unsplash.com/photo-1716876995651-1ff85b65a6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBoYW5kaWNyYWZ0cyUyMHBvdHRlcnl8ZW58MXx8fHwxNzU4ODQ3Njg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Khurja Ceramics Co.',
        category: 'Tableware',
        description: 'Beautiful ceramic dinner set with hand-painted floral motifs. Set includes 6 plates, 6 bowls. Dishwasher safe.',
        madeInIndia: true,
        rating: 4.5,
        inStock: true
      },
      {
        id: 'clay_water_bottle',
        name: 'Clay Water Bottle - Natural Cooler (1L)',
        price: 320,
        image: 'https://images.unsplash.com/photo-1716876995651-1ff85b65a6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBoYW5kaWNyYWZ0cyUyMHBvdHRlcnl8ZW58MXx8fHwxNzU4ODQ3Njg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Khurja Ceramics Co.',
        category: 'Health & Wellness',
        description: 'Traditional clay water bottle for natural cooling. Keeps water 5-10°C cooler. Eco-friendly alternative to plastic.',
        madeInIndia: true,
        rating: 4.6,
        inStock: true
      }
    ]
  },
  organic_foods: {
    name: 'Kisan Fresh Direct',
    description: 'Farm-to-table organic vegetables & millets directly from certified organic farms across Punjab, Haryana, and Rajasthan. Supporting sustainable agriculture and farmer livelihoods.',
    rating: 4.8,
    deliveryTime: '6-8 hours',
    products: [
      {
        id: 'organic_carrots',
        name: 'Organic Purple Top Carrots (1kg)',
        price: 65,
        image: 'https://images.unsplash.com/photo-1722456503963-f248c6f2c385?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwdmVnZXRhYmxlcyUyMGNhcnJvdHMlMjBpbmRpYW4lMjBmYXJtaW5nfGVufDF8fHx8MTc1ODg5MzEzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Kisan Fresh Direct',
        category: 'Vegetables',
        description: 'Fresh organic purple top carrots from Punjab farms. High in beta-carotene. Harvested yesterday, delivered today.',
        madeInIndia: true,
        rating: 4.7,
        inStock: true
      },
      {
        id: 'finger_millet',
        name: 'Organic Finger Millet - Ragi (2kg)',
        price: 180,
        image: 'https://images.unsplash.com/photo-1722456503963-f248c6f2c385?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwdmVnZXRhYmxlcyUyMGNhcnJvdHMlMjBpbmRpYW4lMjBmYXJtaW5nfGVufDF8fHx8MTc1ODg5MzEzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Kisan Fresh Direct',
        category: 'Millets',
        description: 'Nutrient-dense finger millet from Karnataka. Rich in calcium and iron. Stone-cleaned and sorted. Gluten-free superfood.',
        madeInIndia: true,
        rating: 4.8,
        inStock: true
      },
      {
        id: 'organic_tomatoes',
        name: 'Desi Organic Tomatoes (2kg)',
        price: 95,
        image: 'https://images.unsplash.com/photo-1722456503963-f248c6f2c385?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwdmVnZXRhYmxlcyUyMGNhcnJvdHMlMjBpbmRpYW4lMjBmYXJtaW5nfGVufDF8fHx8MTc1ODg5MzEzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Kisan Fresh Direct',
        category: 'Vegetables',
        description: 'Traditional desi variety tomatoes with authentic tangy taste. Grown in Maharashtra without chemicals. Firm and juicy.',
        madeInIndia: true,
        rating: 4.6,
        inStock: true
      },
      {
        id: 'pearl_millet',
        name: 'Organic Pearl Millet - Bajra (2kg)',
        price: 160,
        image: 'https://images.unsplash.com/photo-1722456503963-f248c6f2c385?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwdmVnZXRhYmxlcyUyMGNhcnJvdHMlMjBpbmRpYW4lMjBmYXJtaW5nfGVufDF8fHx8MTc1ODg5MzEzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Kisan Fresh Direct',
        category: 'Millets',
        description: 'Drought-resistant pearl millet from Rajasthan. High protein and fiber. Perfect for rotis and porridge.',
        madeInIndia: true,
        rating: 4.5,
        inStock: true
      },
      {
        id: 'organic_spinach',
        name: 'Fresh Organic Spinach - Palak (500g)',
        price: 35,
        image: 'https://images.unsplash.com/photo-1722456503963-f248c6f2c385?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwdmVnZXRhYmxlcyUyMGNhcnJvdHMlMjBpbmRpYW4lMjBmYXJtaW5nfGVufDF8fHx8MTc1ODg5MzEzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Kisan Fresh Direct',
        category: 'Leafy Greens',
        description: 'Fresh organic spinach leaves harvested this morning. High in iron, folates. Tender baby leaves, perfect for salads.',
        madeInIndia: true,
        rating: 4.4,
        inStock: true
      }
    ]
  },
  ayurvedic_herbs: {
    name: 'Vaidya Herbal',
    description: 'Certified organic herbs from pristine Himalayan valleys and Western Ghats. Following traditional Ayurvedic preparation methods with modern quality testing for purity and potency.',
    rating: 4.7,
    deliveryTime: '1-2 days',
    products: [
      {
        id: 'ashwagandha_powder',
        name: 'Organic Ashwagandha Root Powder (200g)',
        price: 380,
        image: 'https://images.unsplash.com/photo-1758525732480-8df43412b54c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjBheXVydmVkaWMlMjBwcm9kdWN0cyUyMG5hdHVyYWx8ZW58MXx8fHwxNzU4ODkyMzA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Vaidya Herbal',
        category: 'Adaptogenic Herbs',
        description: 'Premium ashwagandha root powder for stress relief and vitality. 5% withanolides. Grown at 4000ft in Himachal Pradesh.',
        madeInIndia: true,
        rating: 4.9,
        inStock: true
      },
      {
        id: 'triphala_churna',
        name: 'Traditional Triphala Churna (250g)',
        price: 165,
        image: 'https://images.unsplash.com/photo-1758525732480-8df43412b54c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjBheXVydmVkaWMlMjBwcm9kdWN0cyUyMG5hdHVyYWx8ZW58MXx8fHwxNzU4ODkyMzA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Vaidya Herbal',
        category: 'Digestive Health',
        description: 'Classical triphala blend: amla, haritaki, bibhitaki. Equal proportions for optimal digestive support and detoxification.',
        madeInIndia: true,
        rating: 4.7,
        inStock: true
      },
      {
        id: 'tulsi_powder',
        name: 'Holy Basil - Tulsi Leaf Powder (150g)',
        price: 140,
        image: 'https://images.unsplash.com/photo-1758525732480-8df43412b54c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjBheXVydmVkaWMlMjBwcm9kdWN0cyUyMG5hdHVyYWx8ZW58MXx8fHwxNzU4ODkyMzA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Vaidya Herbal',
        category: 'Respiratory Health',
        description: 'Sacred tulsi (Ocimum sanctum) leaf powder. Immunity booster and stress reliever. Shade-dried to preserve essential oils.',
        madeInIndia: true,
        rating: 4.6,
        inStock: true
      },
      {
        id: 'amla_powder',
        name: 'Vitamin C Rich Amla Powder (250g)',
        price: 195,
        image: 'https://images.unsplash.com/photo-1758525732480-8df43412b54c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjBheXVydmVkaWMlMjBwcm9kdWN0cyUyMG5hdHVyYWx8ZW58MXx8fHwxNzU4ODkyMzA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Vaidya Herbal',
        category: 'Antioxidants',
        description: 'Fresh amla powder with 20x more Vitamin C than oranges. Natural antioxidant for skin and hair health. No preservatives.',
        madeInIndia: true,
        rating: 4.8,
        inStock: true
      }
    ]
  },
  brass_utensils: {
    name: 'Moradabad Brass Works',
    description: '100+ years of traditional metalwork craftsmanship from Moradabad, the brass city of India. Each piece is hand-forged by skilled artisans using age-old techniques.',
    rating: 4.4,
    deliveryTime: '2-3 days',
    products: [
      {
        id: 'brass_dinner_set',
        name: 'Traditional Brass Thali Set (5 pieces)',
        price: 2200,
        image: 'https://images.unsplash.com/photo-1753166332263-86ca9a1fe242?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFzcyUyMHV0ZW5zaWxzJTIwdHJhZGl0aW9uYWwlMjBpbmRpYW58ZW58MXx8fHwxNzU4ODkzMTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Moradabad Brass Works',
        category: 'Dinnerware',
        description: 'Authentic brass thali set with engraved patterns. Includes thali, bowls, glass. Antimicrobial properties. Food-safe lacquer.',
        madeInIndia: true,
        rating: 4.5,
        inStock: true
      },
      {
        id: 'copper_water_bottle',
        name: 'Pure Copper Water Bottle (1L)',
        price: 650,
        image: 'https://images.unsplash.com/photo-1753166332263-86ca9a1fe242?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFzcyUyMHV0ZW5zaWxzJTIwdHJhZGl0aW9uYWwlMjBpbmRpYW58ZW58MXx8fHwxNzU4ODkzMTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Moradabad Brass Works',
        category: 'Health & Wellness',
        description: '99.7% pure copper water bottle with leak-proof cap. Ayurvedic benefits. Natural antibacterial. Wide mouth for easy cleaning.',
        madeInIndia: true,
        rating: 4.6,
        inStock: true
      },
      {
        id: 'brass_diya_set',
        name: 'Handcrafted Brass Diya Set (6 pieces)',
        price: 480,
        image: 'https://images.unsplash.com/photo-1753166332263-86ca9a1fe242?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFzcyUyMHV0ZW5zaWxzJTIwdHJhZGl0aW9uYWwlMjBpbmRpYW58ZW58MXx8fHwxNzU4ODkzMTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Moradabad Brass Works',
        category: 'Religious Items',
        description: 'Traditional brass diyas with intricate floral patterns. Perfect for festivals and daily prayers. Burns for 4-5 hours.',
        madeInIndia: true,
        rating: 4.3,
        inStock: true
      },
      {
        id: 'brass_kalash',
        name: 'Ceremonial Brass Kalash with Stand',
        price: 1200,
        image: 'https://images.unsplash.com/photo-1753166332263-86ca9a1fe242?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFzcyUyMHV0ZW5zaWxzJTIwdHJhZGl0aW9uYWwlMjBpbmRpYW58ZW58MXx8fHwxNzU4ODkzMTIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Moradabad Brass Works',
        category: 'Religious Items',
        description: 'Sacred brass kalash for pujas and ceremonies. Hand-hammered with traditional motifs. 8-inch height with decorative stand.',
        madeInIndia: true,
        rating: 4.7,
        inStock: true
      }
    ]
  },
  tribal_art: {
    name: 'Tribal Arts Collective',
    description: 'Empowering 50+ tribal artists across central India. Authentic Gond, Warli, and Madhubani art forms preserving ancient storytelling traditions while providing fair income to indigenous communities.',
    rating: 4.6,
    deliveryTime: '3-5 days',
    products: [
      {
        id: 'gond_painting',
        name: 'Gond Art Canvas Painting - Tree of Life',
        price: 2800,
        image: 'https://images.unsplash.com/photo-1580467469359-91a73a6e92ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBhcnQlMjBpbmRpYSUyMGhhbmRpY3JhZnRzfGVufDF8fHx8MTc1ODg5MzEyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Tribal Arts Collective',
        category: 'Wall Art',
        description: 'Original Gond painting by tribal artist from Madhya Pradesh. 16x20 inch canvas. Depicts traditional tree of life motif.',
        madeInIndia: true,
        rating: 4.8,
        inStock: true
      },
      {
        id: 'warli_clay_pots',
        name: 'Warli Painted Clay Pots Set (3 pieces)',
        price: 950,
        image: 'https://images.unsplash.com/photo-1580467469359-91a73a6e92ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBhcnQlMjBpbmRpYSUyMGhhbmRpY3JhZnRzfGVufDF8fHx8MTc1ODg5MzEyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Tribal Arts Collective',
        category: 'Handicrafts',
        description: 'Traditional Warli art on terracotta pots. Hand-painted by Maharashtra tribal women. Perfect for plants or decoration.',
        madeInIndia: true,
        rating: 4.5,
        inStock: true
      },
      {
        id: 'dokra_figurine',
        name: 'Dokra Metal Craft - Dancing Couple',
        price: 1650,
        image: 'https://images.unsplash.com/photo-1580467469359-91a73a6e92ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBhcnQlMjBpbmRpYSUyMGhhbmRpY3JhZnRzfGVufDF8fHx8MTc1ODg5MzEyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Tribal Arts Collective',
        category: 'Sculptures',
        description: 'Ancient Dokra lost-wax casting technique from Chhattisgarh. Bronze figurine represents celebration of life. 6-inch height.',
        madeInIndia: true,
        rating: 4.7,
        inStock: true
      },
      {
        id: 'bamboo_basket',
        name: 'Handwoven Bamboo Storage Basket',
        price: 580,
        image: 'https://images.unsplash.com/photo-1580467469359-91a73a6e92ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBhcnQlMjBpbmRpYSUyMGhhbmRpY3JhZnRzfGVufDF8fHx8MTc1ODg5MzEyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Tribal Arts Collective',
        category: 'Home Organization',
        description: 'Sustainable bamboo basket handwoven by tribal craftspeople from Arunachal Pradesh. Natural, eco-friendly storage solution.',
        madeInIndia: true,
        rating: 4.4,
        inStock: true
      }
    ]
  },
  leather_goods: {
    name: 'Kolhapuri Chappal House',
    description: 'Authentic Kolhapuri chappals & leather accessories handcrafted by skilled artisans in Kolhapur, Maharashtra. Using traditional vegetable tanning methods for 150+ years.',
    rating: 4.3,
    deliveryTime: '3-4 days',
    products: [
      {
        id: 'kolhapuri_chappal_men',
        name: 'Authentic Kolhapuri Chappal - Men\'s',
        price: 1450,
        image: 'https://images.unsplash.com/photo-1699371831257-c52da716a213?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb2xoYXB1cmklMjBjaGFwcGFsJTIwbGVhdGhlciUyMHNob2VzfGVufDF8fHx8MTc1ODg5MzEyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Kolhapuri Chappal House',
        category: 'Footwear',
        description: 'Handcrafted Kolhapuri chappal with traditional design. Buffalo leather sole, vegetable-tanned. Sizes 6-12 available.',
        madeInIndia: true,
        rating: 4.4,
        inStock: true
      },
      {
        id: 'leather_wallet',
        name: 'Handstitched Leather Wallet - Brown',
        price: 850,
        image: 'https://images.unsplash.com/photo-1699371831257-c52da716a213?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb2xoYXB1cmklMjBjaGFwcGFsJTIwbGVhdGhlciUyMHNob2VzfGVufDF8fHx8MTc1ODg5MzEyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Kolhapuri Chappal House',
        category: 'Accessories',
        description: 'Premium leather wallet hand-stitched with cotton thread. 6 card slots, currency compartment. Ages beautifully with use.',
        madeInIndia: true,
        rating: 4.2,
        inStock: true
      },
      {
        id: 'leather_bag',
        name: 'Vintage Leather Satchel Bag',
        price: 3200,
        image: 'https://images.unsplash.com/photo-1699371831257-c52da716a213?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb2xoYXB1cmklMjBjaGFwcGFsJTIwbGVhdGhlciUyMHNob2VzfGVufDF8fHx8MTc1ODg5MzEyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Kolhapuri Chappal House',
        category: 'Bags',
        description: 'Handcrafted vintage-style leather satchel. Full-grain buffalo hide. Laptop compartment, multiple pockets. Brass fittings.',
        madeInIndia: true,
        rating: 4.5,
        inStock: true
      },
      {
        id: 'leather_belt',
        name: 'Traditional Leather Belt - Black',
        price: 680,
        image: 'https://images.unsplash.com/photo-1699371831257-c52da716a213?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb2xoYXB1cmklMjBjaGFwcGFsJTIwbGVhdGhlciUyMHNob2VzfGVufDF8fHx8MTc1ODg5MzEyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        vendor: 'Kolhapuri Chappal House',
        category: 'Accessories',
        description: 'Classic leather belt with solid brass buckle. 35mm width. Vegetable-tanned cowhide. Available in waist sizes 28-44 inches.',
        madeInIndia: true,
        rating: 4.1,
        inStock: true
      }
    ]
  }
};

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
  onSelectProduct?: (product: Product) => void;
  isInCart: boolean;
}

function ProductCard({ product, onAddToCart, onSelectProduct, isInCart }: ProductCardProps) {
  const [quantity, setQuantity] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    if (quantity > 0) {
      onAddToCart(product, quantity);
      setAddedToCart(true);
      setQuantity(0);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  const handleQuickAdd = () => {
    onAddToCart(product, 1);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -4 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group"
    >
      <Card className="overflow-hidden apple-card apple-shadow-lg bg-card/90 backdrop-blur-sm border-0">
        <CardContent className="p-0">
          <div className="relative">
            {/* Product Image */}
            <div 
              className="aspect-square relative overflow-hidden cursor-pointer"
              onClick={() => onSelectProduct?.(product)}
            >
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Floating badges */}
              <div className="absolute top-2 left-2 flex flex-col gap-1">
                {product.rating >= 4.8 && (
                  <Badge className="bg-apple-yellow/90 text-black text-xs px-2 py-1 backdrop-blur-sm">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    Bestseller
                  </Badge>
                )}
                {product.madeInIndia && (
                  <Badge className="bg-apple-green/90 text-white text-xs px-2 py-1 backdrop-blur-sm">
                    Made in India
                  </Badge>
                )}
              </div>

              {/* Quick actions on hover */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute top-2 right-2 flex flex-col gap-2"
                  >
                    <Button
                      size="sm"
                      variant="secondary"
                      className="h-8 w-8 p-0 rounded-full bg-white/20 backdrop-blur-md border-0 hover:bg-white/30"
                    >
                      <Heart className="w-4 h-4" />
                    </Button>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="h-8 w-8 p-0 rounded-full bg-white/20 backdrop-blur-md border-0 hover:bg-white/30"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>{product.name}</DialogTitle>
                          <DialogDescription>{product.description}</DialogDescription>
                        </DialogHeader>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="aspect-square">
                            <ImageWithFallback
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover rounded-lg"
                            />
                          </div>
                          <div className="space-y-4">
                            <div className="flex items-center gap-2">
                              <Star className="w-4 h-4 fill-apple-yellow text-apple-yellow" />
                              <span className="font-semibold">{product.rating}</span>
                              <Badge variant="secondary" className="text-xs">
                                {product.category}
                              </Badge>
                            </div>
                            <p className="text-2xl font-black">₹{product.price}</p>
                            <p className="text-apple-gray-6 leading-relaxed">{product.description}</p>
                            <Button 
                              className="w-full apple-button bg-apple-blue hover:bg-apple-blue/90"
                              onClick={handleQuickAdd}
                            >
                              Quick Add to Cart
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Quick add button */}
              <AnimatePresence>
                {(isHovered || addedToCart) && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="absolute bottom-2 right-2"
                  >
                    <Button
                      size="sm"
                      className={`h-9 w-9 p-0 rounded-full transition-all duration-300 ${
                        addedToCart 
                          ? 'bg-apple-green hover:bg-apple-green scale-110' 
                          : 'bg-apple-blue hover:bg-apple-blue/90'
                      }`}
                      onClick={handleQuickAdd}
                      disabled={!product.inStock}
                    >
                      <motion.div
                        animate={addedToCart ? { scale: [1, 1.2, 1] } : {}}
                        transition={{ duration: 0.3 }}
                      >
                        {addedToCart ? <Zap className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </motion.div>
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Product Info */}
            <div className="p-3">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 
                  className="font-bold text-sm leading-tight line-clamp-2 group-hover:text-apple-blue transition-colors cursor-pointer"
                  onClick={() => onSelectProduct?.(product)}
                >
                  {product.name}
                </h4>
                <div className="flex items-center gap-1 shrink-0">
                  <Star className="w-3 h-3 fill-apple-yellow text-apple-yellow" />
                  <span className="text-xs font-semibold">{product.rating}</span>
                </div>
              </div>
              
              <p className="text-xs text-apple-gray-6 font-medium line-clamp-2 mb-3 leading-relaxed">
                {product.description}
              </p>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-black text-lg">₹{product.price}</p>
                  <p className="text-xs text-apple-gray-6 font-medium">
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </p>
                </div>
                
                {/* Quantity controls */}
                <div className="flex items-center gap-2">
                  {quantity > 0 ? (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 w-7 p-0 rounded-full border-secondary hover:bg-secondary/50"
                        onClick={() => setQuantity(Math.max(0, quantity - 1))}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-6 text-center text-sm font-bold">{quantity}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 w-7 p-0 rounded-full border-secondary hover:bg-secondary/50"
                        onClick={() => setQuantity(quantity + 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 w-7 p-0 rounded-full border-secondary hover:bg-secondary/50"
                      onClick={() => setQuantity(1)}
                      disabled={!product.inStock}
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  )}
                </div>
              </div>
              
              {/* Add to Cart Button */}
              {quantity > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3"
                >
                  <Button
                    size="sm"
                    className="w-full apple-button bg-apple-blue hover:bg-apple-blue/90 h-8"
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                  >
                    Add {quantity} to Cart
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function VendorScreen({ vendor, cart, onNavigate, onAddToCart, onSelectProduct }: VendorScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState('all');
  const [showMadeInIndiaOnly, setShowMadeInIndiaOnly] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const vendorInfo = vendorData[vendor];
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (!vendorInfo) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p>Vendor not found</p>
      </div>
    );
  }

  // Get unique categories
  const categories = useMemo(() => {
    const cats = vendorInfo.products.map(p => p.category);
    return ['all', ...Array.from(new Set(cats))];
  }, [vendorInfo.products]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = vendorInfo.products.filter(product => {
      // Search filter
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
          !product.description.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      
      // Category filter
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      
      // Made in India filter
      if (showMadeInIndiaOnly && !product.madeInIndia) {
        return false;
      }
      
      // Price range filter
      if (priceRange !== 'all') {
        const [min, max] = priceRange.split('-').map(Number);
        if (max && (product.price < min || product.price > max)) {
          return false;
        }
        if (!max && product.price < min) {
          return false;
        }
      }
      
      return true;
    });

    // Sort products
    switch (sortBy) {
      case 'price_low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default: // featured
        filtered.sort((a, b) => b.rating - a.rating);
    }
    
    return filtered;
  }, [vendorInfo.products, searchQuery, selectedCategory, sortBy, priceRange, showMadeInIndiaOnly]);

  return (
    <div className="min-h-screen bg-background">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-apple-blue to-apple-blue/80 text-white">
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                size="sm"
                variant="secondary"
                className="apple-button bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-sm"
                onClick={() => onNavigate('home')}
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              
              <div>
                <h1 className="text-lg font-black tracking-tight">{vendorInfo.name}</h1>
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-apple-yellow text-apple-yellow" />
                    <span className="font-semibold">{vendorInfo.rating}</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span className="font-medium">{vendorInfo.deliveryTime}</span>
                  </div>
                  <span>•</span>
                  <span className="font-medium">{filteredProducts.length} items</span>
                </div>
              </div>
            </div>
            
            <Button
              size="sm"
              variant="secondary"
              className="relative apple-button bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-sm"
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

        {/* Search Bar */}
        <div className="px-4 pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-apple-gray-6" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white/10 border-white/20 text-white placeholder-white/70 backdrop-blur-sm"
            />
          </div>
        </div>
      </div>

      {/* Vendor Info */}
      <div className="p-4 border-b border-secondary">
        <p className="text-apple-gray-6 font-medium leading-relaxed">{vendorInfo.description}</p>
        <div className="flex gap-2 mt-3">
          <Badge className="bg-apple-green/20 text-apple-green font-bold px-3 py-1 rounded-full">
            Made in India Certified
          </Badge>
          <Badge className="bg-apple-blue/20 text-apple-blue font-bold px-3 py-1 rounded-full">
            Authentic Products
          </Badge>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-secondary">
        <div className="p-4">
          <div className="flex items-center gap-3 overflow-x-auto">
            <Button
              size="sm"
              variant="outline"
              className="shrink-0 apple-button border-secondary"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
            </Button>

            {/* Category Pills */}
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((category) => (
                <Button
                  key={category}
                  size="sm"
                  variant={selectedCategory === category ? "default" : "outline"}
                  className={`shrink-0 apple-button capitalize ${
                    selectedCategory === category 
                      ? 'bg-apple-blue hover:bg-apple-blue/90 text-white' 
                      : 'border-secondary hover:bg-secondary/50'
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category === 'all' ? 'All' : category}
                </Button>
              ))}
            </div>
          </div>

          {/* Expanded Filters */}
          <AnimatePresence>
            {isFilterOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mt-4 space-y-3 border-t border-secondary pt-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Sort By</label>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="border-secondary">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="featured">Featured</SelectItem>
                        <SelectItem value="price_low">Price: Low to High</SelectItem>
                        <SelectItem value="price_high">Price: High to Low</SelectItem>
                        <SelectItem value="rating">Highest Rated</SelectItem>
                        <SelectItem value="name">Name A-Z</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Price Range</label>
                    <Select value={priceRange} onValueChange={setPriceRange}>
                      <SelectTrigger className="border-secondary">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Prices</SelectItem>
                        <SelectItem value="0-100">Under ₹100</SelectItem>
                        <SelectItem value="100-500">₹100 - ₹500</SelectItem>
                        <SelectItem value="500-1000">₹500 - ₹1000</SelectItem>
                        <SelectItem value="1000-5000">₹1000 - ₹5000</SelectItem>
                        <SelectItem value="5000">Above ₹5000</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="madeInIndia"
                      checked={showMadeInIndiaOnly}
                      onChange={(e) => setShowMadeInIndiaOnly(e.target.checked)}
                      className="rounded border-secondary"
                    />
                    <label htmlFor="madeInIndia" className="text-sm font-medium">
                      Made in India Only
                    </label>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Products Grid */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-black text-xl tracking-tight">
            Products ({filteredProducts.length})
          </h3>
          {searchQuery && (
            <Badge variant="secondary" className="text-xs">
              Showing results for "{searchQuery}"
            </Badge>
          )}
        </div>

        <motion.div 
          layout
          className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onSelectProduct={onSelectProduct}
                isInCart={cart.some(item => item.product.id === product.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-apple-gray-6 font-medium">No products found matching your criteria.</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setPriceRange('all');
                setShowMadeInIndiaOnly(false);
              }}
            >
              Clear all filters
            </Button>
          </motion.div>
        )}
      </div>

      {/* Bottom spacing for mobile */}
      <div className="h-6"></div>
    </div>
  );
}