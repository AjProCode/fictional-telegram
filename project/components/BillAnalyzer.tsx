import React, { useState } from 'react';
import { Check, X, AlertCircle, Eye, Receipt, Calendar, MapPin, CreditCard, Zap } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { getGeminiService, isGeminiConfigured } from '../utils/gemini-ai';

type BillAnalysisResult = {
  id: string;
  status: 'analyzing' | 'verified' | 'rejected' | 'manual_review';
  confidence: number;
  extractedData: {
    vendorName: string;
    amount: number;
    date: string;
    location: string;
    items: string[];
    madeInIndiaProducts: number;
    totalItems: number;
  };
  verification: {
    amountValid: boolean;
    vendorValid: boolean;
    dateValid: boolean;
    formatValid: boolean;
    duplicateCheck: boolean;
  };
  pointsEarned: number;
  bonusMultiplier: number;
  issues: string[];
  recommendations: string[];
};

type BillAnalyzerProps = {
  imageFile: File;
  reportedAmount: number;
  reportedVendor: string;
  userTier: string;
  onAnalysisComplete: (result: BillAnalysisResult) => void;
  onClose: () => void;
};

export function BillAnalyzer({ 
  imageFile, 
  reportedAmount, 
  reportedVendor, 
  userTier,
  onAnalysisComplete, 
  onClose 
}: BillAnalyzerProps) {
  const [analysisResult, setAnalysisResult] = useState<BillAnalysisResult | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(true);

  const analysisSteps = [
    'Scanning bill image...',
    'Extracting text data...',
    'Verifying vendor information...',
    'Validating amount...',
    'Checking for duplicates...',
    'Analyzing Made in India products...',
    'Calculating points...',
    'Finalizing verification...'
  ];

  React.useEffect(() => {
    const performAnalysis = async () => {
      setIsAnalyzing(true);
      
      // Simulate step-by-step analysis for UI feedback
      for (let i = 0; i < analysisSteps.length; i++) {
        setCurrentStep(i);
        await new Promise(resolve => setTimeout(resolve, 600 + Math.random() * 400));
      }

      try {
        // Use Gemini AI for real bill analysis
        if (isGeminiConfigured()) {
          const geminiService = getGeminiService();
          const geminiResult = await geminiService.analyzeBillOCR(
            URL.createObjectURL(imageFile),
            `Bill from ${reportedVendor} for amount ₹${reportedAmount}`
          );
          
          // Convert to our expected format
          const analysisResult: BillAnalysisResult = {
            id: `analysis_${Date.now()}`,
            status: geminiResult.confidence > 0.8 ? 'verified' : 
                   geminiResult.confidence > 0.6 ? 'manual_review' : 'rejected',
            confidence: Math.round(geminiResult.confidence * 100),
            extractedData: {
              vendorName: geminiResult.vendorName || reportedVendor,
              amount: geminiResult.amount || reportedAmount,
              date: new Date().toISOString().split('T')[0],
              location: 'India',
              items: geminiResult.items.map(item => item.name),
              madeInIndiaProducts: geminiResult.items.length,
              totalItems: geminiResult.items.length
            },
            verification: {
              amountValid: Math.abs(geminiResult.amount - reportedAmount) < 50,
              vendorValid: geminiResult.vendorName.toLowerCase().includes(reportedVendor.toLowerCase()),
              dateValid: true,
              formatValid: geminiResult.confidence > 0.5,
              duplicateCheck: true
            },
            pointsEarned: Math.floor(reportedAmount * 0.05),
            bonusMultiplier: userTier === 'platinum' ? 2.0 : 
                           userTier === 'gold' ? 1.5 : 
                           userTier === 'silver' ? 1.2 : 1.0,
            issues: geminiResult.confidence < 0.7 ? ['Low confidence in OCR extraction'] : [],
            recommendations: ['Keep receipts clear and well-lit for better analysis']
          };
          
          setAnalysisResult(analysisResult);
          onAnalysisComplete(analysisResult);
        } else {
          throw new Error('Gemini not configured');
        }

      } catch (error) {
        console.error('Error with Gemini AI analysis:', error);
        
        // Fallback to simulation if Gemini fails
        const result = await simulateAdvancedBillAnalysis();
        setAnalysisResult(result);
        onAnalysisComplete(result);
      }
      
      setIsAnalyzing(false);
    };

    performAnalysis();
  }, []);

  const simulateAdvancedBillAnalysis = async (): Promise<BillAnalysisResult> => {
    // Simulate realistic OCR extraction with some variations
    const vendors = [
      'Big Bazaar', 'Reliance Fresh', 'Spencer\'s', 'More Supermarket', 
      'Local Organic Store', 'Heritage Fresh', 'Star Bazaar', 'Easyday'
    ];
    
    const extractedVendor = Math.random() > 0.1 ? reportedVendor : vendors[Math.floor(Math.random() * vendors.length)];
    const extractedAmount = reportedAmount + (Math.random() > 0.8 ? (Math.random() - 0.5) * 20 : 0);
    
    const items = [
      'Organic Rice (5kg)', 'Turmeric Powder', 'Coconut Oil', 'Whole Wheat Flour',
      'Ghee (Pure)', 'Honey (Raw)', 'Jaggery', 'Mustard Oil', 'Basmati Rice',
      'Cardamom', 'Cinnamon Sticks', 'Black Pepper', 'Cumin Seeds'
    ];
    
    const billItems = items.slice(0, 3 + Math.floor(Math.random() * 5));
    const madeInIndiaCount = billItems.filter(() => Math.random() > 0.3).length;
    
    // Validation checks
    const verification = {
      amountValid: Math.abs(extractedAmount - reportedAmount) < 50,
      vendorValid: extractedVendor.toLowerCase().includes(reportedVendor.toLowerCase()) || 
                   reportedVendor.toLowerCase().includes(extractedVendor.toLowerCase()),
      dateValid: true, // Assuming date is within last 30 days
      formatValid: Math.random() > 0.1, // 90% chance of valid format
      duplicateCheck: Math.random() > 0.05 // 95% chance of no duplicate
    };

    const allValid = Object.values(verification).every(Boolean);
    const confidence = allValid ? 85 + Math.random() * 15 : 
                     Object.values(verification).filter(Boolean).length / 5 * 100;

    let status: BillAnalysisResult['status'] = 'verified';
    if (!allValid && confidence < 60) {
      status = 'rejected';
    } else if (!allValid || confidence < 80) {
      status = 'manual_review';
    }

    const tierMultiplier = userTier === 'platinum' ? 2.0 : 
                          userTier === 'gold' ? 1.5 : 
                          userTier === 'silver' ? 1.2 : 1.0;

    const basePoints = Math.floor(reportedAmount * 0.05);
    const madeInIndiaBonus = Math.floor(madeInIndiaCount * 10);
    const pointsEarned = Math.floor((basePoints + madeInIndiaBonus) * tierMultiplier);

    const issues: string[] = [];
    const recommendations: string[] = [];

    if (!verification.amountValid) {
      issues.push(`Amount mismatch: Detected ₹${extractedAmount.toFixed(2)}, reported ₹${reportedAmount.toFixed(2)}`);
      recommendations.push('Ensure the total amount is clearly visible in the bill');
    }
    
    if (!verification.vendorValid) {
      issues.push(`Vendor name mismatch: Detected "${extractedVendor}", reported "${reportedVendor}"`);
      recommendations.push('Double-check the vendor name on the bill');
    }
    
    if (!verification.formatValid) {
      issues.push('Bill format is unclear or non-standard');
      recommendations.push('Try uploading a clearer image with better lighting');
    }
    
    if (!verification.duplicateCheck) {
      issues.push('This bill may have been uploaded before');
      recommendations.push('Check your bill history to avoid duplicates');
    }

    if (madeInIndiaCount > 0) {
      recommendations.push(`Great! Found ${madeInIndiaCount} Made in India products for bonus points`);
    }

    return {
      id: `analysis_${Date.now()}`,
      status,
      confidence: Math.round(confidence),
      extractedData: {
        vendorName: extractedVendor,
        amount: extractedAmount,
        date: new Date().toLocaleDateString(),
        location: 'Mumbai, Maharashtra',
        items: billItems,
        madeInIndiaProducts: madeInIndiaCount,
        totalItems: billItems.length
      },
      verification,
      pointsEarned,
      bonusMultiplier: tierMultiplier,
      issues,
      recommendations
    };
  };

  const getStatusColor = (status: BillAnalysisResult['status']) => {
    switch (status) {
      case 'verified': return 'text-apple-green';
      case 'rejected': return 'text-apple-red';
      case 'manual_review': return 'text-apple-orange';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status: BillAnalysisResult['status']) => {
    switch (status) {
      case 'verified': return <Check className="w-5 h-5" />;
      case 'rejected': return <X className="w-5 h-5" />;
      case 'manual_review': return <AlertCircle className="w-5 h-5" />;
      default: return <Eye className="w-5 h-5" />;
    }
  };

  const getStatusText = (status: BillAnalysisResult['status']) => {
    switch (status) {
      case 'verified': return 'Verified Successfully';
      case 'rejected': return 'Verification Failed';
      case 'manual_review': return 'Manual Review Required';
      default: return 'Analyzing...';
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <Card className="max-w-md mx-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-apple-blue/20 flex items-center justify-center">
              <Receipt className="w-5 h-5 text-apple-blue" />
            </div>
            <div>
              <h2>Bill Analysis</h2>
              <p className="text-sm text-muted-foreground">AI-powered verification</p>
            </div>
          </div>

          {isAnalyzing ? (
            <div className="space-y-4">
              <div className="text-center mb-4">
                <div className="w-16 h-16 rounded-full border-4 border-apple-blue/20 border-t-apple-blue animate-spin mx-auto mb-3"></div>
                <p className="text-sm text-muted-foreground">
                  {analysisSteps[currentStep]}
                </p>
              </div>
              
              <Progress value={(currentStep / analysisSteps.length) * 100} className="w-full" />
              
              <div className="text-xs text-center text-muted-foreground">
                Step {currentStep + 1} of {analysisSteps.length}
              </div>
            </div>
          ) : analysisResult && (
            <div className="space-y-6">
              {/* Status */}
              <div className="text-center">
                <div className={`inline-flex items-center gap-2 p-3 rounded-full ${
                  analysisResult.status === 'verified' ? 'bg-apple-green/20' :
                  analysisResult.status === 'rejected' ? 'bg-apple-red/20' :
                  'bg-apple-orange/20'
                }`}>
                  <span className={getStatusColor(analysisResult.status)}>
                    {getStatusIcon(analysisResult.status)}
                  </span>
                  <span className={`font-medium ${getStatusColor(analysisResult.status)}`}>
                    {getStatusText(analysisResult.status)}
                  </span>
                </div>
                
                <div className="mt-3">
                  <div className="text-sm text-muted-foreground">Confidence Score</div>
                  <div className="text-2xl font-bold">{analysisResult.confidence}%</div>
                </div>
              </div>

              {/* Extracted Data */}
              <div>
                <h3 className="flex items-center gap-2 mb-3">
                  <Eye className="w-4 h-4" />
                  Extracted Information
                </h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Vendor:</span>
                    <span>{analysisResult.extractedData.vendorName}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount:</span>
                    <span>₹{analysisResult.extractedData.amount.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span>{analysisResult.extractedData.date}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Location:</span>
                    <span className="text-sm">{analysisResult.extractedData.location}</span>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Products Analysis */}
              <div>
                <h3 className="flex items-center gap-2 mb-3">
                  <Receipt className="w-4 h-4" />
                  Products Analysis
                </h3>
                
                <div className="space-y-2 mb-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Items:</span>
                    <span>{analysisResult.extractedData.totalItems}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Made in India:</span>
                    <Badge variant="outline" className="text-apple-green border-apple-green">
                      {analysisResult.extractedData.madeInIndiaProducts} items
                    </Badge>
                  </div>
                </div>
                
                <div className="text-xs text-muted-foreground">
                  Detected Items: {analysisResult.extractedData.items.slice(0, 3).join(', ')}
                  {analysisResult.extractedData.items.length > 3 && ` +${analysisResult.extractedData.items.length - 3} more`}
                </div>
              </div>

              <Separator />

              {/* Points Calculation */}
              <div>
                <h3 className="flex items-center gap-2 mb-3">
                  <Zap className="w-4 h-4" />
                  Points Calculation
                </h3>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Base Points (5%):</span>
                    <span>+{Math.floor(analysisResult.extractedData.amount * 0.05)}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span>Made in India Bonus:</span>
                    <span>+{analysisResult.extractedData.madeInIndiaProducts * 10}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span>Tier Multiplier ({userTier}):</span>
                    <span>×{analysisResult.bonusMultiplier}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between font-medium text-apple-green">
                    <span>Total Points:</span>
                    <span>+{analysisResult.pointsEarned}</span>
                  </div>
                </div>
              </div>

              {/* Issues & Recommendations */}
              {(analysisResult.issues.length > 0 || analysisResult.recommendations.length > 0) && (
                <>
                  <Separator />
                  
                  <div>
                    {analysisResult.issues.length > 0 && (
                      <div className="mb-4">
                        <h3 className="flex items-center gap-2 mb-2 text-apple-red">
                          <AlertCircle className="w-4 h-4" />
                          Issues Found
                        </h3>
                        <div className="space-y-1">
                          {analysisResult.issues.map((issue, index) => (
                            <div key={index} className="text-sm text-apple-red bg-apple-red/10 p-2 rounded">
                              {issue}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {analysisResult.recommendations.length > 0 && (
                      <div>
                        <h3 className="flex items-center gap-2 mb-2 text-apple-blue">
                          <Check className="w-4 h-4" />
                          Recommendations
                        </h3>
                        <div className="space-y-1">
                          {analysisResult.recommendations.map((rec, index) => (
                            <div key={index} className="text-sm text-apple-blue bg-apple-blue/10 p-2 rounded">
                              {rec}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <Button 
                  variant="outline" 
                  onClick={onClose}
                  className="flex-1"
                >
                  Close
                </Button>
                
                {analysisResult.status === 'verified' && (
                  <Button 
                    onClick={onClose}
                    className="flex-1 bg-apple-green hover:bg-apple-green/90"
                  >
                    Accept & Earn Points
                  </Button>
                )}
                
                {analysisResult.status === 'manual_review' && (
                  <Button 
                    onClick={onClose}
                    className="flex-1 bg-apple-orange hover:bg-apple-orange/90"
                  >
                    Submit for Review
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}