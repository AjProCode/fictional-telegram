import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ShieldAlert, RefreshCw } from 'lucide-react';

interface ReAuthScreenProps {
  onSignInAgain: () => void;
  onTryAgain: () => void;
}

export function ReAuthScreen({ onSignInAgain, onTryAgain }: ReAuthScreenProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-6 apple-card text-center">
        <div className="w-16 h-16 bg-apple-orange/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <ShieldAlert className="w-8 h-8 text-apple-orange" />
        </div>
        
        <h2 className="mb-4">Session Expired</h2>
        
        <p className="text-muted-foreground mb-6">
          Your session has expired or there was an authentication issue. 
          Please sign in again to continue using SwaDesi.
        </p>
        
        <div className="space-y-3">
          <Button 
            onClick={onSignInAgain}
            className="w-full apple-button bg-apple-blue hover:bg-apple-blue/90"
          >
            Sign In Again
          </Button>
          
          <Button 
            onClick={onTryAgain}
            variant="outline"
            className="w-full"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        </div>
        
        <p className="text-xs text-muted-foreground mt-4">
          If you continue to have issues, please clear your browser cache and try again.
        </p>
      </Card>
    </div>
  );
}