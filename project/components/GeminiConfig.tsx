import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Settings, 
  Key, 
  CheckCircle, 
  AlertCircle, 
  ExternalLink,
  Info,
  Zap,
  Sparkles,
  Bot
} from 'lucide-react';
import { initializeGeminiService, isGeminiConfigured } from '../utils/gemini-ai';

interface GeminiConfigProps {
  onClose: () => void;
}

export function GeminiConfig({ onClose }: GeminiConfigProps) {
  const [apiKey, setApiKey] = useState('');
  const [isTestingKey, setIsTestingKey] = useState(false);
  const [keyStatus, setKeyStatus] = useState<'none' | 'valid' | 'invalid'>('none');
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    // Check if API key is already set
    const envKey = typeof process !== 'undefined' && process.env ? process.env.NEXT_PUBLIC_GEMINI_API_KEY : null;
    const storedKey = typeof window !== 'undefined' ? localStorage.getItem('gemini_api_key') : null;
    const providedKey = 'AIzaSyCXx8atw1-kl4AA_DEDsabFnSpqAxM6ySg'; // The API key provided by user
    
    const currentKey = envKey || storedKey || providedKey;
    if (currentKey && currentKey !== 'YOUR_GEMINI_API_KEY_HERE') {
      setApiKey(currentKey);
      setKeyStatus('valid');
      
      // Store the provided key if it's not already stored
      if (!storedKey && providedKey) {
        localStorage.setItem('gemini_api_key', providedKey);
      }
    }
  }, []);

  const testApiKey = async (keyToTest: string) => {
    setIsTestingKey(true);
    
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${keyToTest}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: "Hello! Just testing the API connection. Please respond with 'API Working'."
            }]
          }]
        })
      });

      if (response.ok) {
        setKeyStatus('valid');
        return true;
      } else {
        setKeyStatus('invalid');
        return false;
      }
    } catch (error) {
      console.error('API key test failed:', error);
      setKeyStatus('invalid');
      return false;
    } finally {
      setIsTestingKey(false);
    }
  };

  const handleSaveKey = async () => {
    if (!apiKey.trim()) return;
    
    const isValid = await testApiKey(apiKey.trim());
    
    if (isValid) {
      // Store the API key locally (in production, use secure storage)
      localStorage.setItem('gemini_api_key', apiKey.trim());
      
      // Initialize the Gemini AI service with the new key
      initializeGeminiService(apiKey.trim());
      
      alert('API key saved successfully! Gemini AI is now active.');
      onClose();
    } else {
      alert('Invalid API key. Please check your key and try again.');
    }
  };

  const openGeminiDocs = () => {
    window.open('https://ai.google.dev/gemini-api/docs/get-started/tutorial?lang=rest', '_blank');
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-apple-blue/20 flex items-center justify-center">
              <Bot className="w-5 h-5 text-apple-blue" />
            </div>
            <div>
              <CardTitle className="flex items-center gap-2">
                Gemini AI Configuration
                <Sparkles className="w-5 h-5 text-apple-yellow" />
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Configure Google's Gemini AI for enhanced shopping assistance
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              <strong>Enhanced AI Features:</strong> With Gemini AI configured, you'll get more intelligent responses, 
              better bill analysis, personalized recommendations, and natural conversation flow.
            </AlertDescription>
          </Alert>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Current Status
              </h3>
              <Badge variant={keyStatus === 'valid' ? 'default' : keyStatus === 'invalid' ? 'destructive' : 'outline'}>
                {keyStatus === 'valid' ? (
                  <>
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Active
                  </>
                ) : keyStatus === 'invalid' ? (
                  <>
                    <AlertCircle className="w-3 h-3 mr-1" />
                    Invalid Key
                  </>
                ) : (
                  'Not Configured'
                )}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-3 bg-muted rounded-lg">
                <div className="font-medium text-apple-green">✅ Smart Assistant</div>
                <div className="text-muted-foreground">Intelligent chat responses</div>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <div className="font-medium text-apple-green">✅ Bill Analysis</div>
                <div className="text-muted-foreground">AI-powered OCR & verification</div>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <div className="font-medium text-apple-green">✅ Recommendations</div>
                <div className="text-muted-foreground">Personalized product suggestions</div>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <div className="font-medium text-apple-green">✅ Multiple Personalities</div>
                <div className="text-muted-foreground">Maya, Arjun, and Priya</div>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2">
                <Key className="w-4 h-4" />
                API Key Configuration
              </h3>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={openGeminiDocs}
                className="text-xs"
              >
                <ExternalLink className="w-3 h-3 mr-1" />
                Get API Key
              </Button>
            </div>

            <div className="space-y-3">
              <Label htmlFor="apiKey">Google Gemini API Key</Label>
              <div className="relative">
                <Input
                  id="apiKey"
                  type={showKey ? "text" : "password"}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Enter your Gemini API key..."
                  className="pr-20"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs h-6 px-2"
                >
                  {showKey ? 'Hide' : 'Show'}
                </Button>
              </div>
              
              <div className="text-xs text-muted-foreground space-y-1">
                <p>• Visit <a href="https://ai.google.dev/" className="text-apple-blue hover:underline" target="_blank" rel="noopener">Google AI Studio</a> to get your free API key</p>
                <p>• The API key will be stored locally and used for AI features</p>
                <p>• Free tier includes generous usage limits for personal use</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                onClick={handleSaveKey}
                disabled={!apiKey.trim() || isTestingKey}
                className="flex-1"
              >
                {isTestingKey ? 'Testing...' : 'Save & Test Key'}
              </Button>
              
              <Button 
                variant="outline"
                onClick={onClose}
                className="flex-1"
              >
                {keyStatus === 'valid' ? 'Done' : 'Skip for Now'}
              </Button>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-medium">
              <Settings className="w-4 h-4" />
              Fallback Mode
            </h3>
            <div className="text-sm text-muted-foreground">
              <p>Without an API key, SwaDesi will use intelligent fallback responses that still provide helpful assistance, but with limited AI capabilities.</p>
            </div>
          </div>

          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-xs">
              <strong>Privacy Note:</strong> Your API key is stored locally and only used to communicate with Google's Gemini API. 
              No data is shared with third parties beyond Google's AI service.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
}