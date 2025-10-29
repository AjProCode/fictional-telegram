import React, { useState, useEffect } from 'react';
import { 
  Store, 
  ShoppingBag, 
  DollarSign, 
  TrendingUp, 
  Package, 
  Clock, 
  Users,
  Settings,
  Plus,
  Filter,
  Search,
  Bell,
  LogOut,
  BarChart3,
  Eye,
  Edit,
  Trash2,
  Check,
  X,
  AlertCircle,
  Star
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { toast } from 'sonner@2.0.3';
import { Vendor, vendorSignOut } from '../utils/supabase/vendor-auth';
import { 
  VendorProduct, 
  VendorOrder, 
  VendorAnalytics,
  getVendorProducts,
  getVendorOrders,
  getVendorAnalytics,
  createProduct,
  updateProduct,
  deleteProduct,
  updateVendorOrder,
  acceptOrder,
  rejectOrder,
  markOrderReady,
  toggleProductAvailability
} from '../utils/supabase/vendor-database';

interface VendorDashboardProps {
  vendor: Vendor;
  onLogout: () => void;
}

export const VendorDashboard: React.FC<VendorDashboardProps> = ({ vendor, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [products, setProducts] = useState<VendorProduct[]>([]);
  const [orders, setOrders] = useState<VendorOrder[]>([]);
  const [analytics, setAnalytics] = useState<VendorAnalytics | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [orderFilter, setOrderFilter] = useState<string>('all');
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<VendorProduct | null>(null);

  // New product form state
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    cost: '',
    description: '',
    category: '',
    preparationTime: '',
    image: '',
    inStock: true,
    inventoryCount: ''
  });

  // Load vendor data
  useEffect(() => {
    loadVendorData();
  }, []);

  const loadVendorData = async () => {
    try {
      setIsLoading(true);
      const [productsData, ordersData, analyticsData] = await Promise.all([
        getVendorProducts(),
        getVendorOrders(),
        getVendorAnalytics()
      ]);
      
      setProducts(productsData);
      setOrders(ordersData);
      setAnalytics(analyticsData);
    } catch (error) {
      console.error('Error loading vendor data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await vendorSignOut();
      toast.success('Logged out successfully');
      onLogout();
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Failed to log out');
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const productData = {
        name: newProduct.name,
        price: parseFloat(newProduct.price),
        cost: parseFloat(newProduct.cost),
        description: newProduct.description,
        category: newProduct.category,
        preparationTime: parseInt(newProduct.preparationTime),
        image: newProduct.image || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400',
        inStock: newProduct.inStock,
        inventoryCount: newProduct.inventoryCount ? parseInt(newProduct.inventoryCount) : undefined,
        vendor: vendor.businessName,
        madeInIndia: true, // Default for local vendors
        rating: 4.5, // Default rating
        margin: parseFloat(newProduct.price) - parseFloat(newProduct.cost),
        isAvailable: true
      };

      await createProduct(productData);
      toast.success('Product added successfully!');
      setIsAddProductOpen(false);
      setNewProduct({
        name: '',
        price: '',
        cost: '',
        description: '',
        category: '',
        preparationTime: '',
        image: '',
        inStock: true,
        inventoryCount: ''
      });
      loadVendorData();
    } catch (error) {
      console.error('Error adding product:', error);
      toast.error('Failed to add product');
    }
  };

  const handleToggleAvailability = async (productId: string, isAvailable: boolean) => {
    try {
      await toggleProductAvailability(productId, isAvailable);
      setProducts(prev => prev.map(p => 
        p.id === productId ? { ...p, isAvailable } : p
      ));
      toast.success(`Product ${isAvailable ? 'enabled' : 'disabled'} successfully`);
    } catch (error) {
      console.error('Error toggling availability:', error);
      toast.error('Failed to update product availability');
    }
  };

  const handleAcceptOrder = async (orderId: string) => {
    try {
      await acceptOrder(orderId);
      setOrders(prev => prev.map(o => 
        o.id === orderId ? { ...o, status: 'confirmed' as const } : o
      ));
      toast.success('Order accepted successfully!');
    } catch (error) {
      console.error('Error accepting order:', error);
      toast.error('Failed to accept order');
    }
  };

  const handleRejectOrder = async (orderId: string, reason: string) => {
    try {
      await rejectOrder(orderId, reason);
      setOrders(prev => prev.map(o => 
        o.id === orderId ? { ...o, status: 'cancelled' as const } : o
      ));
      toast.success('Order rejected');
    } catch (error) {
      console.error('Error rejecting order:', error);
      toast.error('Failed to reject order');
    }
  };

  const handleMarkReady = async (orderId: string) => {
    try {
      await markOrderReady(orderId);
      setOrders(prev => prev.map(o => 
        o.id === orderId ? { ...o, status: 'out_for_delivery' as const } : o
      ));
      toast.success('Order marked ready for pickup!');
    } catch (error) {
      console.error('Error marking order ready:', error);
      toast.error('Failed to mark order ready');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'placed': return 'bg-blue-500';
      case 'confirmed': return 'bg-green-500';
      case 'preparing': return 'bg-yellow-500';
      case 'out_for_delivery': return 'bg-purple-500';
      case 'delivered': return 'bg-green-600';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.items.some(item => item.product.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = orderFilter === 'all' || order.status === orderFilter;
    return matchesSearch && matchesFilter;
  });

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-swadesi-orange mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-swadesi-orange/10 rounded-full flex items-center justify-center">
              <Store className="h-6 w-6 text-swadesi-orange" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">{vendor.businessName}</h1>
              <p className="text-sm text-muted-foreground">{vendor.category.replace('_', ' ')}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Badge variant={vendor.isVerified ? "default" : "secondary"} className="gap-1">
              {vendor.isVerified ? <Check className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
              {vendor.isVerified ? 'Verified' : 'Pending Verification'}
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="apple-button"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="apple-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                  <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analytics?.totalOrders || 0}</div>
                  <p className="text-xs text-muted-foreground">
                    +12% from last month
                  </p>
                </CardContent>
              </Card>

              <Card className="apple-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹{analytics?.totalRevenue?.toLocaleString() || 0}</div>
                  <p className="text-xs text-muted-foreground">
                    +8% from last month
                  </p>
                </CardContent>
              </Card>

              <Card className="apple-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Products</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{products.length}</div>
                  <p className="text-xs text-muted-foreground">
                    {products.filter(p => p.isAvailable).length} available
                  </p>
                </CardContent>
              </Card>

              <Card className="apple-card">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rating</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{vendor.rating.toFixed(1)}</div>
                  <p className="text-xs text-muted-foreground">
                    {analytics?.customerSatisfaction?.totalReviews || 0} reviews
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Orders */}
            <Card className="apple-card">
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>Latest orders that need your attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orders.slice(0, 5).map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(order.status)}`} />
                        <div>
                          <p className="font-medium">Order #{order.id.slice(-6)}</p>
                          <p className="text-sm text-muted-foreground">
                            {order.items.length} items • ₹{order.total}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline" className="capitalize">
                        {order.status.replace('_', ' ')}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Orders</h2>
              <div className="flex items-center gap-3">
                <Input
                  placeholder="Search orders..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-64 apple-card"
                />
                <Select value={orderFilter} onValueChange={setOrderFilter}>
                  <SelectTrigger className="w-40 apple-card">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Orders</SelectItem>
                    <SelectItem value="placed">New</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="preparing">Preparing</SelectItem>
                    <SelectItem value="out_for_delivery">Ready</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-4">
              {filteredOrders.map((order) => (
                <Card key={order.id} className="apple-card">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(order.status)}`} />
                        <div>
                          <CardTitle className="text-lg">Order #{order.id.slice(-6)}</CardTitle>
                          <CardDescription>
                            {new Date(order.placedAt).toLocaleString()}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="capitalize">
                          {order.status.replace('_', ' ')}
                        </Badge>
                        <span className="font-bold">₹{order.total}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">Items:</h4>
                        <div className="space-y-2">
                          {order.items.map((item, index) => (
                            <div key={index} className="flex justify-between">
                              <span>{item.product.name} x{item.quantity}</span>
                              <span>₹{item.product.price * item.quantity}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {order.customerNote && (
                        <div>
                          <h4 className="font-medium mb-1">Customer Note:</h4>
                          <p className="text-sm text-muted-foreground">{order.customerNote}</p>
                        </div>
                      )}

                      {order.status === 'placed' && (
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleAcceptOrder(order.id)}
                            className="bg-green-600 hover:bg-green-700 text-white"
                          >
                            <Check className="h-4 w-4 mr-2" />
                            Accept
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => handleRejectOrder(order.id, 'Out of stock')}
                            className="border-red-200 text-red-600 hover:bg-red-50"
                          >
                            <X className="h-4 w-4 mr-2" />
                            Reject
                          </Button>
                        </div>
                      )}

                      {order.status === 'preparing' && (
                        <Button
                          onClick={() => handleMarkReady(order.id)}
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          <Check className="h-4 w-4 mr-2" />
                          Mark Ready for Pickup
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Products</h2>
              <div className="flex items-center gap-3">
                <Input
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-64 apple-card"
                />
                <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-swadesi-orange hover:bg-swadesi-orange/90 text-white">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Product
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Add New Product</DialogTitle>
                      <DialogDescription>
                        Create a new product for your menu
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleAddProduct} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Product Name</Label>
                          <Input
                            id="name"
                            value={newProduct.name}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="category">Category</Label>
                          <Input
                            id="category"
                            value={newProduct.category}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, category: e.target.value }))}
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                          id="description"
                          value={newProduct.description}
                          onChange={(e) => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                          required
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="price">Selling Price (₹)</Label>
                          <Input
                            id="price"
                            type="number"
                            step="0.01"
                            value={newProduct.price}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, price: e.target.value }))}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="cost">Cost Price (₹)</Label>
                          <Input
                            id="cost"
                            type="number"
                            step="0.01"
                            value={newProduct.cost}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, cost: e.target.value }))}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="preparationTime">Prep Time (mins)</Label>
                          <Input
                            id="preparationTime"
                            type="number"
                            value={newProduct.preparationTime}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, preparationTime: e.target.value }))}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="image">Image URL</Label>
                          <Input
                            id="image"
                            value={newProduct.image}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, image: e.target.value }))}
                            placeholder="https://example.com/image.jpg"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="inventoryCount">Inventory Count</Label>
                          <Input
                            id="inventoryCount"
                            type="number"
                            value={newProduct.inventoryCount}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, inventoryCount: e.target.value }))}
                            placeholder="Optional"
                          />
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Switch
                          id="inStock"
                          checked={newProduct.inStock}
                          onCheckedChange={(checked) => setNewProduct(prev => ({ ...prev, inStock: checked }))}
                        />
                        <Label htmlFor="inStock">In Stock</Label>
                      </div>

                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => setIsAddProductOpen(false)}>
                          Cancel
                        </Button>
                        <Button type="submit" className="bg-swadesi-orange hover:bg-swadesi-orange/90 text-white">
                          Add Product
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="apple-card">
                  <CardHeader className="pb-3">
                    <div className="aspect-video relative overflow-hidden rounded-lg bg-muted">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="object-cover w-full h-full"
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400';
                        }}
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <h3 className="font-semibold">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.category}</p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-lg font-bold">₹{product.price}</p>
                        <p className="text-xs text-muted-foreground">
                          Cost: ₹{product.cost} • Margin: ₹{product.margin}
                        </p>
                      </div>
                      <Badge variant={product.isAvailable ? "default" : "secondary"}>
                        {product.isAvailable ? 'Available' : 'Unavailable'}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{product.preparationTime}m</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleToggleAvailability(product.id, !product.isAvailable)}
                        >
                          {product.isAvailable ? <Eye className="h-4 w-4" /> : <Eye className="h-4 w-4 opacity-50" />}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Analytics</h2>
              <Select defaultValue="week">
                <SelectTrigger className="w-40 apple-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="apple-card">
                <CardHeader>
                  <CardTitle>Average Order Value</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">₹{analytics?.averageOrderValue?.toFixed(0) || 0}</div>
                  <p className="text-sm text-muted-foreground">+5% from last week</p>
                </CardContent>
              </Card>

              <Card className="apple-card">
                <CardHeader>
                  <CardTitle>Total Commission</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">₹{analytics?.totalCommission?.toFixed(0) || 0}</div>
                  <p className="text-sm text-muted-foreground">Platform fees</p>
                </CardContent>
              </Card>

              <Card className="apple-card">
                <CardHeader>
                  <CardTitle>Customer Satisfaction</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">
                    {analytics?.customerSatisfaction?.averageRating?.toFixed(1) || '0.0'}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Based on {analytics?.customerSatisfaction?.totalReviews || 0} reviews
                  </p>
                </CardContent>
              </Card>
            </div>

            {analytics?.topSellingProducts && analytics.topSellingProducts.length > 0 && (
              <Card className="apple-card">
                <CardHeader>
                  <CardTitle>Top Selling Products</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analytics.topSellingProducts.slice(0, 5).map((item, index) => (
                      <div key={item.product.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 bg-swadesi-orange/10 rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </span>
                          <div>
                            <p className="font-medium">{item.product.name}</p>
                            <p className="text-sm text-muted-foreground">{item.totalSold} sold</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">₹{item.revenue}</p>
                          <p className="text-sm text-muted-foreground">revenue</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};