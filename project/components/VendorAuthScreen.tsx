import React, { useState } from 'react';
import { ArrowLeft, Store, Mail, Lock, User, Phone, MapPin, Tag, Building, FileText } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { toast } from 'sonner@2.0.3';
import { vendorSignIn, vendorSignUp, Vendor } from '../utils/supabase/vendor-auth';

interface VendorAuthScreenProps {
  onLogin: (vendor: Vendor) => void;
  onBack: () => void;
}

const vendorCategories = [
  'Restaurant',
  'Fast Food',
  'Cafe',
  'Bakery',
  'Sweet Shop',
  'Street Food',
  'Grocery Store',
  'Organic Store',
  'Spice Shop',
  'Dairy Products',
  'Meat Shop',
  'Seafood',
  'Fruits & Vegetables',
  'Specialty Foods',
  'Catering Service'
];

export const VendorAuthScreen: React.FC<VendorAuthScreenProps> = ({ onLogin, onBack }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    businessName: '',
    ownerName: '',
    phone: '',
    category: '',
    address: '',
    description: '',
    gstNumber: '',
    fssaiNumber: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { vendor } = await vendorSignIn(formData.email, formData.password);
      toast.success('Welcome back!');
      onLogin(vendor);
    } catch (error: any) {
      console.error('Vendor sign in error:', error);
      toast.error(error.message || 'Sign in failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (formData.password !== formData.confirmPassword) {
        toast.error('Passwords do not match');
        setIsLoading(false);
        return;
      }

      if (formData.password.length < 6) {
        toast.error('Password must be at least 6 characters');
        setIsLoading(false);
        return;
      }

      if (!formData.businessName || !formData.ownerName || !formData.phone || !formData.category || !formData.address) {
        toast.error('Please fill in all required fields');
        setIsLoading(false);
        return;
      }

      const vendor = await vendorSignUp(
        formData.email,
        formData.password,
        formData.businessName,
        formData.ownerName,
        formData.phone,
        formData.category,
        formData.address
      );

      toast.success('Vendor account created successfully!');
      onLogin(vendor);
    } catch (error: any) {
      console.error('Vendor sign up error:', error);
      toast.error(error.message || 'Sign up failed');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      businessName: '',
      ownerName: '',
      phone: '',
      category: '',
      address: '',
      description: '',
      gstNumber: '',
      fssaiNumber: ''
    });
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    resetForm();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="apple-button"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <Store className="h-6 w-6 text-swadesi-orange" />
            <span className="text-lg">SwaDesi Vendor</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl apple-card">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto w-16 h-16 bg-swadesi-orange/10 rounded-full flex items-center justify-center mb-4">
              <Store className="h-8 w-8 text-swadesi-orange" />
            </div>
            <CardTitle className="text-2xl">
              {isSignUp ? 'Join SwaDesi as Vendor' : 'Vendor Sign In'}
            </CardTitle>
            <CardDescription>
              {isSignUp 
                ? 'Register your business and start selling on SwaDesi' 
                : 'Access your vendor dashboard and manage your business'
              }
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={isSignUp ? handleSignUp : handleSignIn} className="space-y-4">
              {/* Common Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="vendor@example.com"
                    required
                    className="apple-card"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    placeholder="••••••••"
                    required
                    className="apple-card"
                  />
                </div>
              </div>

              {/* Sign Up Only Fields */}
              {isSignUp && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="flex items-center gap-2">
                      <Lock className="h-4 w-4" />
                      Confirm Password
                    </Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      placeholder="••••••••"
                      required
                      className="apple-card"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="businessName" className="flex items-center gap-2">
                        <Building className="h-4 w-4" />
                        Business Name *
                      </Label>
                      <Input
                        id="businessName"
                        value={formData.businessName}
                        onChange={(e) => handleInputChange('businessName', e.target.value)}
                        placeholder="Your Restaurant Name"
                        required
                        className="apple-card"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="ownerName" className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Owner Name *
                      </Label>
                      <Input
                        id="ownerName"
                        value={formData.ownerName}
                        onChange={(e) => handleInputChange('ownerName', e.target.value)}
                        placeholder="Your Full Name"
                        required
                        className="apple-card"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+91 9876543210"
                        required
                        className="apple-card"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category" className="flex items-center gap-2">
                        <Tag className="h-4 w-4" />
                        Category *
                      </Label>
                      <Select onValueChange={(value) => handleInputChange('category', value)} required>
                        <SelectTrigger className="apple-card">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {vendorCategories.map((category) => (
                            <SelectItem key={category} value={category.toLowerCase().replace(/ /g, '_')}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address" className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Business Address *
                    </Label>
                    <Textarea
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      placeholder="Complete business address with area and city"
                      required
                      className="apple-card min-h-[80px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description" className="flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Business Description
                    </Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Brief description of your business, specialties, etc."
                      className="apple-card min-h-[80px]"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="gstNumber" className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        GST Number (Optional)
                      </Label>
                      <Input
                        id="gstNumber"
                        value={formData.gstNumber}
                        onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                        placeholder="27AAAGZ1234A1Z5"
                        className="apple-card"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fssaiNumber" className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        FSSAI Number (Optional)
                      </Label>
                      <Input
                        id="fssaiNumber"
                        value={formData.fssaiNumber}
                        onChange={(e) => handleInputChange('fssaiNumber', e.target.value)}
                        placeholder="12345678901234"
                        className="apple-card"
                      />
                    </div>
                  </div>
                </>
              )}

              <Button
                type="submit"
                className="w-full apple-button bg-swadesi-orange hover:bg-swadesi-orange/90 text-white"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                    {isSignUp ? 'Creating Account...' : 'Signing In...'}
                  </div>
                ) : (
                  isSignUp ? 'Create Vendor Account' : 'Sign In'
                )}
              </Button>

              <div className="text-center pt-4">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={toggleMode}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {isSignUp ? 'Already have an account? Sign In' : 'New vendor? Create Account'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};