import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Separator } from './ui/separator';
import { ArrowLeft, Package, Clock, Truck, CheckCircle, Star, MapPin, Phone, User2, Eye } from 'lucide-react';
import { Order } from '../App';

interface OrdersScreenProps {
  orders: Order[];
  onNavigate: (screen: 'home' | 'vendor' | 'cart' | 'bills' | 'orders' | 'profile' | 'chat') => void;
}

const getStatusProgress = (status: Order['status']) => {
  switch (status) {
    case 'placed': return 20;
    case 'confirmed': return 40;
    case 'preparing': return 60;
    case 'out_for_delivery': return 80;
    case 'delivered': return 100;
    default: return 0;
  }
};

const getStatusIcon = (status: Order['status']) => {
  switch (status) {
    case 'placed': return <Clock className="w-4 h-4" />;
    case 'confirmed': return <CheckCircle className="w-4 h-4" />;
    case 'preparing': return <Package className="w-4 h-4" />;
    case 'out_for_delivery': return <Truck className="w-4 h-4" />;
    case 'delivered': return <CheckCircle className="w-4 h-4 text-green-600" />;
    default: return <Clock className="w-4 h-4" />;
  }
};

const getStatusColor = (status: Order['status']) => {
  switch (status) {
    case 'placed': return 'bg-blue-500 text-white';
    case 'confirmed': return 'bg-yellow-500 text-white';
    case 'preparing': return 'bg-orange-500 text-white';
    case 'out_for_delivery': return 'bg-purple-500 text-white';
    case 'delivered': return 'bg-green-500 text-white';
    default: return 'bg-gray-500 text-white';
  }
};

const formatStatus = (status: Order['status']) => {
  return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
};

export function OrdersScreen({ orders, onNavigate }: OrdersScreenProps) {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const renderTrackingTimeline = (order: Order) => {
    const allSteps = [
      { status: 'placed', label: 'Order Placed', icon: Clock },
      { status: 'confirmed', label: 'Order Confirmed', icon: CheckCircle },
      { status: 'preparing', label: 'Being Prepared', icon: Package },
      { status: 'out_for_delivery', label: 'Out for Delivery', icon: Truck },
      { status: 'delivered', label: 'Delivered', icon: CheckCircle }
    ];

    const currentStepIndex = allSteps.findIndex(step => step.status === order.status);

    return (
      <div className="space-y-4">
        {allSteps.map((step, index) => {
          const isCompleted = index <= currentStepIndex;
          const isCurrent = index === currentStepIndex;
          const trackingStep = order.trackingSteps?.find(t => t.status === step.status);
          
          return (
            <div key={step.status} className="flex items-start gap-4">
              <div className={`p-3 rounded-full border-2 ${
                isCompleted ? 'bg-green-500 border-green-500 text-white' : 
                isCurrent ? 'bg-blue-500 border-blue-500 text-white' : 
                'bg-gray-100 border-gray-200 text-gray-400'
              }`}>
                <step.icon className="w-4 h-4" />
              </div>
              
              <div className="flex-1 pb-6">
                <div className={`font-bold text-sm ${isCompleted ? 'text-green-600' : isCurrent ? 'text-blue-600' : 'text-gray-400'}`}>
                  {step.label}
                </div>
                {trackingStep && (
                  <>
                    <div className="text-sm text-gray-600 font-medium">
                      {trackingStep.timestamp.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500 mt-1">{trackingStep.message}</div>
                    {trackingStep.location && (
                      <div className="text-xs text-gray-400 flex items-center gap-1 mt-2 bg-gray-50 px-2 py-1 rounded">
                        <MapPin className="w-3 h-3" />
                        {trackingStep.location}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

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
          <h1 className="text-lg font-black">My Orders</h1>
        </div>
      </div>

      <div className="p-4">
        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-96">
            <Package className="w-16 h-16 text-muted-foreground mb-4" />
            <p className="text-lg mb-2 font-bold">No orders yet</p>
            <p className="text-muted-foreground mb-4 font-bold">Start shopping to see your orders here</p>
            <Button onClick={() => onNavigate('home')} className="bg-swadesi-green hover:bg-swadesi-green/90">
              Start Shopping
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Card key={order.id} className="overflow-hidden bg-card border-0 shadow-lg">
                <CardHeader className="pb-3 bg-secondary text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base font-black">Order #{order.id.slice(-8).toUpperCase()}</CardTitle>
                      <p className="text-sm text-gray-300 font-bold">
                        {order.placedAt.toLocaleDateString()} • {order.items.length} items
                      </p>
                    </div>
                    
                    <Badge className={`${getStatusColor(order.status)} font-bold`}>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(order.status)}
                        {formatStatus(order.status)}
                      </div>
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4 pt-4">
                  {/* Order Progress */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-bold">
                      <span>Order Progress</span>
                      <span>{getStatusProgress(order.status)}%</span>
                    </div>
                    <Progress value={getStatusProgress(order.status)} className="h-3" />
                  </div>

                  {/* Estimated Delivery */}
                  {order.estimatedDelivery && order.status !== 'delivered' && (
                    <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2 text-blue-800">
                        <Clock className="w-4 h-4" />
                        <span className="font-bold text-sm">Estimated Delivery</span>
                      </div>
                      <p className="text-sm text-blue-700 font-medium">
                        {order.estimatedDelivery.toLocaleString()}
                      </p>
                    </div>
                  )}

                  {/* Delivery Person Info */}
                  {order.deliveryPerson && order.status === 'out_for_delivery' && (
                    <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                            <User2 className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="font-bold text-sm text-purple-800">{order.deliveryPerson.name}</div>
                            <div className="text-xs text-purple-600">Delivery Partner</div>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="text-purple-600 border-purple-300">
                          <Phone className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Order Items Preview */}
                  <div className="space-y-3">
                    {order.items.slice(0, 2).map((item) => (
                      <div key={item.product.id} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                        <div className="w-12 h-12 relative">
                          <ImageWithFallback
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover rounded"
                          />
                        </div>
                        
                        <div className="flex-1">
                          <h4 className="font-bold text-sm">{item.product.name}</h4>
                          <p className="text-xs text-muted-foreground font-bold">{item.product.vendor}</p>
                          <p className="text-sm font-bold text-swadesi-green">₹{item.product.price} × {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                    
                    {order.items.length > 2 && (
                      <p className="text-sm text-muted-foreground font-bold text-center">
                        +{order.items.length - 2} more items
                      </p>
                    )}
                  </div>

                  {/* Order Summary */}
                  <div className="border-t pt-3 space-y-2 bg-gray-50 -mx-6 px-6 pb-4">
                    <div className="flex justify-between text-sm">
                      <span className="font-bold">Total Amount</span>
                      <span className="font-black text-swadesi-green">₹{order.total}</span>
                    </div>
                    
                    {order.pointsUsed > 0 && (
                      <div className="flex justify-between text-sm text-green-600">
                        <span className="font-bold">Points Used</span>
                        <span className="font-bold">-₹{order.pointsUsed}</span>
                      </div>
                    )}
                    
                    <div className="flex justify-between text-sm text-points-gold">
                      <span className="font-bold">Points Earned</span>
                      <span className="font-bold">+{order.pointsEarned} points</span>
                    </div>
                  </div>

                  {/* Delivery Status */}
                  {order.status === 'delivered' && order.deliveryTime && (
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <div className="flex items-center gap-2 text-green-800">
                        <CheckCircle className="w-5 h-5" />
                        <span className="font-black">Successfully Delivered!</span>
                      </div>
                      <p className="text-sm text-green-700 mt-2 font-bold">
                        Delivered on {order.deliveryTime.toLocaleDateString()} at{' '}
                        {order.deliveryTime.toLocaleTimeString()}
                      </p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 font-bold"
                          onClick={() => setSelectedOrder(order)}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Track Order
                        </Button>
                      </SheetTrigger>
                      <SheetContent className="w-full sm:max-w-md">
                        <SheetHeader>
                          <SheetTitle className="font-black">Order Tracking</SheetTitle>
                          <SheetDescription>
                            Order #{order.id.slice(-8).toUpperCase()}
                          </SheetDescription>
                        </SheetHeader>
                        
                        <div className="mt-6">
                          {renderTrackingTimeline(order)}
                        </div>
                        
                        {order.deliveryPerson && (
                          <>
                            <Separator className="my-6" />
                            <div className="space-y-4">
                              <h4 className="font-bold">Delivery Partner</h4>
                              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                                  <User2 className="w-6 h-6 text-white" />
                                </div>
                                <div className="flex-1">
                                  <div className="font-bold">{order.deliveryPerson.name}</div>
                                  <div className="text-sm text-gray-600">{order.deliveryPerson.phone}</div>
                                </div>
                                <Button size="sm" variant="outline">
                                  <Phone className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </>
                        )}
                      </SheetContent>
                    </Sheet>
                    
                    {order.status === 'delivered' && (
                      <>
                        <Button variant="outline" size="sm" className="flex-1 font-bold">
                          <Star className="w-4 h-4 mr-2" />
                          Rate Order
                        </Button>
                        <Button size="sm" className="flex-1 bg-swadesi-green hover:bg-swadesi-green/90 font-bold">
                          Reorder
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Bottom spacing */}
      <div className="h-6"></div>
    </div>
  );
}