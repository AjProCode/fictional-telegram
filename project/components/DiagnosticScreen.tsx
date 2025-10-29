import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase/client';
import { Button } from './ui/button';
import { Card } from './ui/card';

export function DiagnosticScreen() {
  const [diagnostics, setDiagnostics] = useState({
    supabaseConnection: 'checking...',
    authStatus: 'checking...',
    databaseAccess: 'checking...',
    errors: [] as string[]
  });

  useEffect(() => {
    runDiagnostics();
  }, []);

  const runDiagnostics = async () => {
    const errors: string[] = [];
    let supabaseConnection = 'failed';
    let authStatus = 'failed';
    let databaseAccess = 'failed';

    try {
      // Test Supabase connection
      const { data, error } = await supabase.from('profiles').select('count').limit(1);
      if (error) {
        errors.push(`Supabase connection error: ${error.message}`);
      } else {
        supabaseConnection = 'success';
      }
    } catch (err) {
      errors.push(`Supabase connection failed: ${err}`);
    }

    try {
      // Test auth status
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) {
        errors.push(`Auth error: ${error.message}`);
      } else {
        authStatus = user ? 'authenticated' : 'not authenticated';
      }
    } catch (err) {
      errors.push(`Auth check failed: ${err}`);
    }

    try {
      // Test database access
      const { data, error } = await supabase
        .from('profiles')
        .select('id')
        .limit(1);
      
      if (error) {
        errors.push(`Database access error: ${error.message}`);
      } else {
        databaseAccess = 'success';
      }
    } catch (err) {
      errors.push(`Database access failed: ${err}`);
    }

    setDiagnostics({
      supabaseConnection,
      authStatus,
      databaseAccess,
      errors
    });
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto space-y-4">
        <Card className="p-6">
          <h1 className="mb-4">SwaDesi App Diagnostics</h1>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Supabase Connection:</span>
              <span className={`font-medium ${
                diagnostics.supabaseConnection === 'success' ? 'text-green-500' : 
                diagnostics.supabaseConnection === 'checking...' ? 'text-yellow-500' : 'text-red-500'
              }`}>
                {diagnostics.supabaseConnection}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span>Auth Status:</span>
              <span className={`font-medium ${
                diagnostics.authStatus === 'authenticated' ? 'text-green-500' :
                diagnostics.authStatus === 'checking...' ? 'text-yellow-500' : 'text-gray-500'
              }`}>
                {diagnostics.authStatus}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span>Database Access:</span>
              <span className={`font-medium ${
                diagnostics.databaseAccess === 'success' ? 'text-green-500' :
                diagnostics.databaseAccess === 'checking...' ? 'text-yellow-500' : 'text-red-500'
              }`}>
                {diagnostics.databaseAccess}
              </span>
            </div>
          </div>

          {diagnostics.errors.length > 0 && (
            <div className="mt-4 p-3 bg-red-900/20 border border-red-500/20 rounded">
              <h3 className="text-red-400 font-medium mb-2">Issues Found:</h3>
              {diagnostics.errors.map((error, index) => (
                <p key={index} className="text-sm text-red-300 mb-1">{error}</p>
              ))}
              
              {diagnostics.errors.some(e => e.includes('profiles')) && (
                <div className="mt-3 p-2 bg-blue-900/20 border border-blue-500/20 rounded">
                  <p className="text-blue-300 text-sm">
                    <strong>Fix:</strong> Run the SQL setup script in your Supabase dashboard to create the required tables.
                  </p>
                </div>
              )}
            </div>
          )}

          <Button 
            onClick={runDiagnostics} 
            className="w-full mt-4"
            variant="outline"
          >
            Run Diagnostics Again
          </Button>
          
          {diagnostics.supabaseConnection === 'success' && 
           diagnostics.databaseAccess === 'success' && (
            <Button 
              onClick={() => window.location.reload()} 
              className="w-full mt-2"
            >
              Continue to App
            </Button>
          )}
        </Card>
      </div>
    </div>
  );
}