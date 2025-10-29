import React, { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ArrowLeft, Upload, Camera, FileImage, CheckCircle, Clock, Zap, Scan } from 'lucide-react';
import { BillUpload, User } from '../App';
import { BillAnalyzer } from './BillAnalyzer';
import { toast } from 'sonner@2.0.3';

interface BillUploadScreenProps {
  billUploads: (Omit<BillUpload, 'image'> & { imageUrl: string })[];
  user: User;
  onNavigate: (screen: 'home' | 'vendor' | 'cart' | 'bills' | 'orders' | 'profile') => void;
  onUploadBill: (vendorName: string, amount: number, image: File) => void;
}

const supportedVendors = [
  'Traditional Spices Co.',
  'Handloom Heritage',
  'Artisan Pottery Works',
  'Organic Valley',
  'Khadi Gramodyog',
  'Fab India',
  'Patanjali',
  'Himalaya',
  'Dabur',
  'Amul',
  'Tata Tea',
  'MDH Spices',
  'Everest Spices',
  'Britannia',
  'Parle'
];

export function BillUploadScreen({ billUploads, user, onNavigate, onUploadBill }: BillUploadScreenProps) {
  const [selectedVendor, setSelectedVendor] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [showAnalyzer, setShowAnalyzer] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleUpload = () => {
    if (!selectedVendor) {
      toast.error('Please select a vendor');
      return;
    }
    
    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    
    if (!selectedImage) {
      toast.error('Please select an image');
      return;
    }

    // Show the bill analyzer instead of direct upload
    setShowAnalyzer(true);
  };

  const handleAnalysisComplete = (analysisResult: any) => {
    if (analysisResult.status === 'verified' || analysisResult.status === 'manual_review') {
      onUploadBill(selectedVendor, parseFloat(amount), selectedImage!);
      
      // Reset form
      setSelectedVendor('');
      setAmount('');
      setSelectedImage(null);
      setPreviewUrl('');
      setShowAnalyzer(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const totalPointsEarned = billUploads.filter(bill => bill.verified).reduce((sum, bill) => sum + bill.pointsEarned, 0);
  const pendingVerification = billUploads.filter(bill => !bill.verified).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-apple-green text-white p-4">
        <div className="flex items-center gap-3">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => onNavigate('home')}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-lg font-black">Upload Bill</h1>
            <p className="text-sm text-green-100">Earn 5% cashback in points</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                <span className="font-medium">Points Earned</span>
              </div>
              <p className="text-2xl font-bold text-green-600">{totalPointsEarned}</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-orange-500" />
                <span className="font-medium">Pending</span>
              </div>
              <p className="text-2xl font-bold text-orange-600">{pendingVerification}</p>
            </CardContent>
          </Card>
        </div>

        {/* Upload Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Upload New Bill
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="vendor">Select Vendor</Label>
              <Select value={selectedVendor} onValueChange={setSelectedVendor}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a supported vendor" />
                </SelectTrigger>
                <SelectContent>
                  {supportedVendors.map((vendor) => (
                    <SelectItem key={vendor} value={vendor}>
                      {vendor}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Bill Amount (₹)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="Enter total amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
              {amount && parseFloat(amount) > 0 && (
                <p className="text-sm text-green-600">
                  You'll earn {Math.floor(parseFloat(amount) * 0.05)} points
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Upload Bill Image</Label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
              />
              
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col gap-2"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera className="w-6 h-6" />
                  <span className="text-sm">Take Photo</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col gap-2"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <FileImage className="w-6 h-6" />
                  <span className="text-sm">Choose File</span>
                </Button>
              </div>

              {previewUrl && (
                <div className="mt-3">
                  <img
                    src={previewUrl}
                    alt="Bill preview"
                    className="w-full max-w-sm mx-auto rounded-lg border"
                  />
                </div>
              )}
            </div>

            <Button
              className="w-full bg-apple-blue hover:bg-apple-blue/90"
              onClick={handleUpload}
              disabled={!selectedVendor || !amount || !selectedImage}
            >
              <Scan className="w-4 h-4 mr-2" />
              Analyze & Upload Bill
            </Button>
          </CardContent>
        </Card>

        {/* Recent Uploads */}
        {billUploads.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Recent Uploads</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {billUploads.slice(0, 5).map((bill) => (
                <div key={bill.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{bill.vendorName}</h4>
                    <p className="text-sm text-muted-foreground">₹{bill.amount}</p>
                    <p className="text-xs text-muted-foreground">
                      {bill.uploadedAt.toLocaleDateString()}
                    </p>
                  </div>
                  
                  <div className="text-right">
                    {bill.verified ? (
                      <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Verified
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Pending
                      </Badge>
                    )}
                    <p className="text-sm text-green-600 mt-1">
                      +{bill.pointsEarned} points
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Supported Vendors Info */}
        <Card>
          <CardHeader>
            <CardTitle>Supported Vendors</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">
              Upload bills from these Made in India brands to earn points:
            </p>
            <div className="flex flex-wrap gap-2">
              {supportedVendors.slice(0, 8).map((vendor) => (
                <Badge key={vendor} variant="outline" className="text-xs">
                  {vendor}
                </Badge>
              ))}
              <Badge variant="outline" className="text-xs">
                +{supportedVendors.length - 8} more
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom spacing */}
      <div className="h-6"></div>

      {/* Bill Analyzer Modal */}
      {showAnalyzer && selectedImage && (
        <div className="fixed inset-0 z-50 bg-background">
          <BillAnalyzer
            imageFile={selectedImage}
            reportedAmount={parseFloat(amount)}
            reportedVendor={selectedVendor}
            userTier={user.pointsTier}
            onAnalysisComplete={handleAnalysisComplete}
            onClose={() => setShowAnalyzer(false)}
          />
        </div>
      )}
    </div>
  );
}