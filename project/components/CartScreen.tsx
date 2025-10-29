import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, Plus, Minus, Zap, CreditCard, Truck, MapPin, Clock, Navigation, Globe } from 'lucide-react';
import { User, CartItem } from '../App';
import { Address, AddressManager } from './AddressManager';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { toast } from 'sonner@2.0.3';

interface CartScreenProps {
  cart: CartItem[];
  user: User;
  onNavigate: (screen: 'home' | 'vendor' | 'cart' | 'bills' | 'orders' | 'profile' | 'chat') => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onPlaceOrder: (pointsUsed: number, selectedAddress?: Address) => void;
  onUpdateUserAddresses?: (addresses: Address[]) => void;
}

export function CartScreen({ cart, user, onNavigate, onUpdateQuantity, onPlaceOrder, onUpdateUserAddresses }: CartScreenProps) {
  const [pointsToUse, setPointsToUse] = useState(0);
  const [address, setAddress] = useState(user.address || '');
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [addresses, setAddresses] = useState<Address[]>(user.savedAddresses || []);
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'upi'>('cod');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showAddressManager, setShowAddressManager] = useState(false);
  const [deliverySlot, setDeliverySlot] = useState<'asap' | 'scheduled'>('asap');
  const [scheduledTime, setScheduledTime] = useState('');

  // Initialize selected address on component mount
  useEffect(() => {
    if (addresses.length > 0 && !selectedAddress) {
      const defaultAddr = addresses.find(addr => addr.isDefault) || addresses[0];
      setSelectedAddress(defaultAddr);
    }
  }, [addresses, selectedAddress]);

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const baseDeliveryFee = selectedAddress?.deliveryFee || 40;
  const deliveryFee = subtotal > 500 ? 0 : baseDeliveryFee;
  const maxPointsUsable = Math.min(user.points, Math.floor(subtotal * 0.5)); // Max 50% of subtotal
  const discount = Math.min(pointsToUse, maxPointsUsable);
  const total = subtotal + deliveryFee - discount;

  const handleAddressChange = (newAddresses: Address[]) => {
    setAddresses(newAddresses);
    if (onUpdateUserAddresses) {
      onUpdateUserAddresses(newAddresses);
    }
  };

  const handleSelectAddress = (address: Address) => {
    setSelectedAddress(address);
    setShowAddressManager(false);
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress && !address.trim()) {
      toast.error('Please select or enter a delivery address');
      return;
    }

    if (deliverySlot === 'scheduled' && !scheduledTime) {
      toast.error('Please select a delivery time');
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      onPlaceOrder(pointsToUse, selectedAddress || undefined);
      setIsProcessing(false);
    }, 2000);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="bg-card text-white px-6 pt-12 pb-6 apple-card border-b">
          <div className="flex items-center gap-4">
            <Button
              size="sm"
              variant="secondary"
              className="apple-button bg-secondary hover:bg-accent rounded-2xl p-3"
              onClick={() => onNavigate('home')}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-xl font-black tracking-tight">Shopping Cart</h1>
          </div>
        </div>
        
        <div className="flex flex-col items-center justify-center h-96 px-6">
          <p className="text-xl font-semibold mb-6 text-apple-gray-6">Your cart is empty</p>
          <Button 
            onClick={() => onNavigate('home')}
            className="bg-apple-blue hover:bg-apple-blue/90 font-bold h-12 px-8 rounded-2xl apple-button"
          >
            Start Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card text-white px-6 pt-12 pb-6 apple-card border-b">
        <div className="flex items-center gap-4">
          <Button
            size="sm"
            variant="secondary"
            className="apple-button bg-secondary hover:bg-accent rounded-2xl p-3"
            onClick={() => onNavigate('home')}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-black tracking-tight">Shopping Cart</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Cart Items */}
        <div className="apple-card apple-shadow">
          <div className="p-6">
            <h2 className="font-black text-lg tracking-tight mb-4">Your Items</h2>
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.product.id} className="flex items-center gap-4 p-4 bg-secondary/20 rounded-2xl">
                  <div className="w-20 h-20 relative">
                    <ImageWithFallback
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="font-bold text-base">{item.product.name}</h4>
                    <p className="text-sm text-apple-gray-6 font-medium">{item.product.vendor}</p>
                    <p className="font-black text-base">₹{item.product.price}</p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-full w-8 h-8 p-0 apple-button"
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    
                    <span className="w-8 text-center font-bold">{item.quantity}</span>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-full w-8 h-8 p-0 apple-button"
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Delivery Address */}
        <div className="apple-card apple-shadow">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-black text-lg tracking-tight flex items-center gap-3">
                <Truck className="w-6 h-6" />
                Delivery Address
              </h2>
              <Dialog open={showAddressManager} onOpenChange={setShowAddressManager}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="apple-button rounded-2xl">
                    <MapPin className="w-4 h-4 mr-2" />
                    {addresses.length > 0 ? 'Change' : 'Add Address'}
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Select Delivery Address</DialogTitle>
                  </DialogHeader>
                  <AddressManager
                    addresses={addresses}
                    selectedAddress={selectedAddress}
                    onAddressChange={handleAddressChange}
                    onSelectAddress={handleSelectAddress}
                    mode="select"
                    showDeliveryInfo={true}
                  />
                </DialogContent>
              </Dialog>
            </div>
            
            {selectedAddress ? (
              <div className="space-y-4">
                <div className="p-4 bg-secondary/20 rounded-2xl">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary rounded-lg">
                      <MapPin className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold mb-1">{selectedAddress.nickname}</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        {selectedAddress.fullAddress}
                      </p>
                      {selectedAddress.apartment && (
                        <Badge variant="outline" className="mr-2 text-xs">
                          {selectedAddress.apartment}
                        </Badge>
                      )}
                      {selectedAddress.landmark && (
                        <Badge variant="outline" className="text-xs">
                          📍 {selectedAddress.landmark}
                        </Badge>
                      )}
                      <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {selectedAddress.estimatedDeliveryTime} min
                        </div>
                        <div className="flex items-center gap-1">
                          <Truck className="w-3 h-3" />
                          ₹{selectedAddress.deliveryFee}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Delivery Time Slots */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold">Delivery Time</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <div className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      deliverySlot === 'asap' 
                        ? 'border-primary bg-primary/10' 
                        : 'border-border bg-secondary/20'
                    }`} onClick={() => setDeliverySlot('asap')}>
                      <div className="flex items-center gap-2 mb-1">
                        <Zap className="w-4 h-4" />
                        <span className="font-semibold">ASAP</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {selectedAddress.estimatedDeliveryTime}-{selectedAddress.estimatedDeliveryTime + 10} min
                      </p>
                    </div>
                    <div className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      deliverySlot === 'scheduled' 
                        ? 'border-primary bg-primary/10' 
                        : 'border-border bg-secondary/20'
                    }`} onClick={() => setDeliverySlot('scheduled')}>
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-4 h-4" />
                        <span className="font-semibold">Schedule</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Choose your time
                      </p>
                    </div>
                  </div>
                  
                  {deliverySlot === 'scheduled' && (
                    <Input
                      type="time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="rounded-2xl h-12 bg-secondary border-none"
                      min={new Date(Date.now() + 60 * 60 * 1000).toTimeString().slice(0, 5)} // 1 hour from now
                    />
                  )}
                </div>
                
                {selectedAddress.instructions && (
                  <div className="p-3 bg-blue-500/10 rounded-2xl">
                    <p className="text-sm text-blue-400 font-medium">
                      📝 {selectedAddress.instructions}
                    </p>
                  </div>
                )}
              </div>
            ) : addresses.length === 0 ? (
              <div className="space-y-3">
                <Label htmlFor="address" className="text-base font-semibold">Enter your address</Label>
                <Input
                  id="address"
                  placeholder="House no, Street, Area, City, Pincode"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="rounded-2xl h-12 bg-secondary border-none text-base"
                />
                <Button
                  variant="outline"
                  onClick={() => setShowAddressManager(true)}
                  className="w-full apple-button rounded-2xl"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Save this address for future orders
                </Button>
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-muted-foreground mb-3">No address selected</p>
                <Button
                  onClick={() => setShowAddressManager(true)}
                  className="apple-button rounded-2xl"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  Select Address
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Points */}
        <div className="apple-card apple-shadow">
          <div className="p-6">
            <h2 className="font-black text-lg tracking-tight mb-4 flex items-center gap-3">
              <Zap className="w-6 h-6" />
              Use Reward Points
            </h2>
            <div className="space-y-4">
              <p className="text-sm text-apple-gray-6 font-medium">
                Available: {user.points} points • Max usable: {maxPointsUsable} points
              </p>
              
              <div className="flex items-center gap-3">
                <Input
                  type="number"
                  placeholder="Points to use"
                  value={pointsToUse}
                  onChange={(e) => setPointsToUse(Math.min(maxPointsUsable, Math.max(0, parseInt(e.target.value) || 0)))}
                  max={maxPointsUsable}
                  min={0}
                  className="rounded-2xl h-12 bg-secondary border-none text-base flex-1"
                />
                <Button
                  variant="outline"
                  onClick={() => setPointsToUse(maxPointsUsable)}
                  disabled={maxPointsUsable === 0}
                  className="apple-button rounded-2xl h-12 px-4 font-bold"
                >
                  Use Max
                </Button>
              </div>
              
              {pointsToUse > 0 && (
                <p className="text-sm text-apple-green font-bold">
                  You'll save ₹{pointsToUse} with points!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="apple-card apple-shadow">
          <div className="p-6">
            <h2 className="font-black text-lg tracking-tight mb-4 flex items-center gap-3">
              <CreditCard className="w-6 h-6" />
              Payment Method
            </h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-2xl">
                <input
                  type="radio"
                  id="cod"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={(e) => setPaymentMethod(e.target.value as 'cod')}
                  className="w-4 h-4"
                />
                <Label htmlFor="cod" className="font-semibold">Cash on Delivery</Label>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-2xl">
                <input
                  type="radio"
                  id="card"
                  name="payment"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={(e) => setPaymentMethod(e.target.value as 'card')}
                  className="w-4 h-4"
                />
                <Label htmlFor="card" className="font-semibold">Credit/Debit Card</Label>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-2xl">
                <input
                  type="radio"
                  id="upi"
                  name="payment"
                  value="upi"
                  checked={paymentMethod === 'upi'}
                  onChange={(e) => setPaymentMethod(e.target.value as 'upi')}
                  className="w-4 h-4"
                />
                <Label htmlFor="upi" className="font-semibold">UPI Payment</Label>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            
            <div className="flex justify-between">
              <span>Delivery Fee {selectedAddress ? `(${selectedAddress.deliveryArea})` : ''}</span>
              <span>₹{deliveryFee}</span>
            </div>
            
            {pointsToUse > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Points Discount</span>
                <span>-₹{discount}</span>
              </div>
            )}
            
            <Separator />
            
            <div className="flex justify-between font-medium">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            
            <div className="text-sm text-muted-foreground">
              You'll earn {Math.floor(total * 0.1)} points on this order
            </div>
            
            {/* GDP Impact Information */}
            <div className="p-3 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg mt-3">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-semibold text-gray-900">GDP Impact</span>
              </div>
              <div className="text-xs text-gray-600 space-y-1">
                <div className="flex justify-between">
                  <span>GDP Contribution:</span>
                  <span className="font-medium text-blue-600">₹{Math.round(total * 0.68)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Jobs Supported:</span>
                  <span className="font-medium text-green-600">{Math.max(1, Math.floor(total / 1000))}</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  🇮🇳 Supporting local businesses strengthens our economy
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Place Order Button */}
        <Button
          className="w-full"
          size="lg"
          onClick={handlePlaceOrder}
          disabled={isProcessing || (!selectedAddress && !address.trim())}
        >
          {isProcessing ? 'Processing...' : `Place Order • ₹${total}`}
        </Button>

        {deliveryFee > 0 && (
          <p className="text-sm text-muted-foreground text-center">
            Add ₹{500 - subtotal} more for free delivery
          </p>
        )}
      </div>

      {/* Bottom spacing */}
      <div className="h-6"></div>
    </div>
  );
}