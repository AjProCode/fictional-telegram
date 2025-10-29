import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "jsr:@supabase/supabase-js@2";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

// Initialize storage bucket on startup
const bucketName = 'make-96fea246-bills';
try {
  const { data: buckets } = await supabase.storage.listBuckets();
  const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
  if (!bucketExists) {
    await supabase.storage.createBucket(bucketName);
    console.log('Bills bucket created successfully');
  }
} catch (error) {
  console.error('Error initializing storage bucket:', error);
}

// Check KV store table on startup and create fallback storage
const tableName = 'kv_store_96fea246';
let kvStoreAvailable = false;
const memoryStore = new Map<string, any>(); // Fallback in-memory storage

try {
  // Try to query the table to see if it exists
  const { error: tableCheckError } = await supabase
    .from(tableName)
    .select('key')
    .limit(1);
  
  if (tableCheckError) {
    console.error('KV store table check failed:', tableCheckError.message);
    console.log('Using in-memory fallback storage for development');
    console.log('Note: Please create the KV store table in your Supabase dashboard:');
    console.log(`CREATE TABLE ${tableName} (key TEXT NOT NULL PRIMARY KEY, value JSONB NOT NULL);`);
    kvStoreAvailable = false;
  } else {
    console.log('KV store table is available and accessible');
    kvStoreAvailable = true;
  }
} catch (error) {
  console.error('Error checking KV store table:', error);
  console.log('Using in-memory fallback storage for development');
  kvStoreAvailable = false;
}

// Fallback KV store functions
const fallbackKV = {
  set: async (key: string, value: any): Promise<void> => {
    memoryStore.set(key, value);
    console.log(`Fallback KV set: ${key}`);
  },
  get: async (key: string): Promise<any> => {
    const value = memoryStore.get(key);
    console.log(`Fallback KV get: ${key}, found: ${value ? 'yes' : 'no'}`);
    return value;
  },
  del: async (key: string): Promise<void> => {
    memoryStore.delete(key);
    console.log(`Fallback KV del: ${key}`);
  },
  getByPrefix: async (prefix: string): Promise<any[]> => {
    const results = [];
    for (const [key, value] of memoryStore.entries()) {
      if (key.startsWith(prefix)) {
        results.push(value);
      }
    }
    console.log(`Fallback KV getByPrefix: ${prefix}, found: ${results.length} items`);
    return results;
  }
};

// Use appropriate KV store based on availability
const kvStore = kvStoreAvailable ? kv : fallbackKV;

// Helper function to verify authentication
const verifyAuth = async (authHeader: string | undefined) => {
  console.log('verifyAuth called with header:', authHeader ? 'present' : 'missing');
  
  if (!authHeader) {
    console.log('No auth header provided');
    return null;
  }
  
  const accessToken = authHeader.split(' ')[1];
  if (!accessToken) {
    console.log('No access token found in auth header');
    return null;
  }

  console.log('Verifying access token with Supabase...');
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error) {
    console.log('Supabase auth error:', error.message);
    return null;
  }
  
  if (!user) {
    console.log('No user found for token');
    return null;
  }

  console.log('User authenticated successfully:', user.id);
  return user;
};

// Health check endpoint
app.get("/make-server-96fea246/health", (c) => {
  return c.json({ 
    status: "ok", 
    timestamp: new Date().toISOString(),
    supabaseUrl: Deno.env.get('SUPABASE_URL') ? 'configured' : 'missing',
    serviceRoleKey: Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ? 'configured' : 'missing'
  });
});

// Auth test endpoint
app.get("/make-server-96fea246/auth/test", async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    console.log('Auth test - received header:', authHeader);
    
    const user = await verifyAuth(authHeader);
    
    if (!user) {
      return c.json({ 
        status: 'unauthorized',
        message: 'Authentication failed',
        authHeader: authHeader ? 'present' : 'missing'
      }, 401);
    }

    return c.json({ 
      status: 'authenticated',
      userId: user.id,
      email: user.email,
      message: 'Authentication successful'
    });
  } catch (error) {
    console.log('Auth test error:', error);
    return c.json({ 
      status: 'error',
      error: error.message 
    }, 500);
  }
});

// Diagnostic endpoint
app.get("/make-server-96fea246/diagnostic", async (c) => {
  try {
    let kvStoreStatus = 'unknown';
    let kvStoreError = null;
    
    // Test KV store
    if (kvStoreAvailable) {
      try {
        const testKey = 'diagnostic_test';
        const testValue = { timestamp: new Date().toISOString() };
        
        await kvStore.set(testKey, testValue);
        const retrieved = await kvStore.get(testKey);
        await kvStore.del(testKey);
        
        kvStoreStatus = retrieved ? 'working' : 'failed';
      } catch (kvError) {
        kvStoreStatus = 'error';
        kvStoreError = kvError.message;
      }
    } else {
      kvStoreStatus = 'table_missing';
      kvStoreError = 'KV store table does not exist. Please create it in Supabase dashboard.';
    }
    
    return c.json({
      status: kvStoreStatus === 'working' ? 'ok' : 'warning',
      timestamp: new Date().toISOString(),
      kvStore: {
        status: kvStoreStatus,
        error: kvStoreError,
        tableName: tableName,
        available: kvStoreAvailable
      },
      supabase: {
        url: Deno.env.get('SUPABASE_URL') ? 'configured' : 'missing',
        serviceRoleKey: Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ? 'configured' : 'missing'
      },
      setup: {
        createTableSQL: `CREATE TABLE ${tableName} (key TEXT NOT NULL PRIMARY KEY, value JSONB NOT NULL);`
      }
    });
  } catch (error) {
    return c.json({
      status: 'error',
      error: error.message,
      timestamp: new Date().toISOString(),
      kvStore: {
        status: 'error',
        error: error.message,
        tableName: tableName,
        available: false
      }
    }, 500);
  }
});

// Authentication endpoints
app.post("/make-server-96fea246/signup", async (c) => {
  try {
    console.log('Signup request received');
    const requestBody = await c.req.json();
    console.log('Request body:', requestBody);
    
    const { email, password, name, phone } = requestBody;
    
    if (!email || !password || !name || !phone) {
      console.log('Missing required fields');
      return c.json({ error: 'Missing required fields' }, 400);
    }

    console.log('Creating user with admin.createUser');
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, phone },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.log('Supabase auth error:', error);
      
      // If user already exists, provide a helpful message
      if (error.message.includes('already been registered') || error.message.includes('already registered')) {
        return c.json({ error: 'A user with this email already exists. Please sign in instead.' }, 409);
      }
      
      return c.json({ error: error.message }, 400);
    }

    if (!data?.user) {
      console.log('No user data returned from Supabase');
      return c.json({ error: 'Failed to create user' }, 500);
    }

    console.log('User created successfully:', data.user.id);

    // Create user profile with initial data
    const userProfile = {
      id: data.user.id,
      name,
      email,
      phone,
      points: 100, // Welcome bonus
      pointsLifetime: 100,
      pointsTier: 'bronze',
      streakDays: 0,
      lastLoginDate: new Date().toISOString(),
      address: '',
      createdAt: new Date().toISOString()
    };

    console.log('Saving user profile to KV store');
    try {
      await kvStore.set(`user_profile_${data.user.id}`, userProfile);
      console.log('User profile saved successfully');
    } catch (kvError) {
      console.log('KV store error saving profile:', kvError);
      return c.json({ error: 'Failed to save user profile' }, 500);
    }

    // Create initial points activity
    const welcomeActivity = {
      id: `activity_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'earned',
      amount: 100,
      source: 'bonus',
      description: 'Welcome bonus for joining SwaDesi!',
      date: new Date().toISOString()
    };

    console.log('Saving welcome activity to KV store');
    try {
      await kvStore.set(`points_activity_${data.user.id}_${welcomeActivity.id}`, welcomeActivity);
      console.log('Welcome activity saved successfully');
    } catch (kvError) {
      console.log('KV store error saving activity:', kvError);
      // Don't fail signup for this, just log the error
    }

    // Now sign in the user to get an access token
    console.log('Signing in the newly created user to get access token');
    
    // Add a small delay to ensure user is fully created
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError || !signInData?.session) {
      console.log('Failed to sign in newly created user:', signInError?.message);
      // For new users without auto-signin, they'll need to manually sign in
      console.log('Signup completed successfully (user needs to sign in manually)');
      return c.json({ 
        profile: userProfile,
        message: 'Account created successfully. Please sign in to continue.' 
      });
    }

    console.log('Signup and auto sign-in completed successfully');
    return c.json({ 
      profile: userProfile,
      access_token: signInData.session.access_token 
    });
  } catch (error) {
    console.log('Signup error (caught in try/catch):', error);
    console.log('Error stack:', error.stack);
    return c.json({ error: 'Internal server error: ' + error.message }, 500);
  }
});

app.post("/make-server-96fea246/signin", async (c) => {
  try {
    console.log('Sign in request received');
    const requestBody = await c.req.json();
    console.log('Sign in request body:', { email: requestBody.email, password: '[REDACTED]' });
    
    const { email, password } = requestBody;
    
    if (!email || !password) {
      console.log('Missing email or password');
      return c.json({ error: 'Email and password are required' }, 400);
    }

    console.log('Attempting sign in with Supabase');
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.log('Supabase sign in error:', error);
      return c.json({ error: error.message }, 401);
    }

    if (!data?.user || !data?.session) {
      console.log('No user or session data returned');
      return c.json({ error: 'Sign in failed - no user data' }, 401);
    }

    console.log('User signed in successfully:', data.user.id);

    // Get user profile
    try {
      let profile = await kvStore.get(`user_profile_${data.user.id}`);
      
      if (profile) {
        console.log('User profile found, updating last login');
        // Update last login date
        const updatedProfile = {
          ...profile,
          lastLoginDate: new Date().toISOString()
        };
        await kvStore.set(`user_profile_${data.user.id}`, updatedProfile);
        
        console.log('Sign in completed successfully');
        return c.json({ 
          profile: updatedProfile,
          access_token: data.session.access_token 
        });
      } else {
        console.log('User profile not found in KV store, creating new profile');
        
        // Create a new profile for existing user (recovery scenario)
        const newProfile = {
          id: data.user.id,
          name: data.user.user_metadata?.name || data.user.email?.split('@')[0] || 'User',
          email: data.user.email || '',
          phone: data.user.user_metadata?.phone || '',
          points: 100, // Welcome bonus
          pointsLifetime: 100,
          pointsTier: 'bronze',
          streakDays: 0,
          lastLoginDate: new Date().toISOString(),
          address: '',
          createdAt: new Date().toISOString()
        };

        try {
          await kvStore.set(`user_profile_${data.user.id}`, newProfile);
          console.log('New user profile created successfully');
          
          // Create initial points activity
          const welcomeActivity = {
            id: `activity_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            type: 'earned',
            amount: 100,
            source: 'bonus',
            description: 'Welcome bonus for joining SwaDesi!',
            date: new Date().toISOString()
          };

          try {
            await kvStore.set(`points_activity_${data.user.id}_${welcomeActivity.id}`, welcomeActivity);
            console.log('Welcome activity created for existing user');
          } catch (activityError) {
            console.log('Failed to create welcome activity for existing user:', activityError);
            // Don't fail sign in for this
          }

          return c.json({ 
            profile: newProfile,
            access_token: data.session.access_token 
          });
        } catch (createError) {
          console.log('Failed to create user profile during sign in:', createError);
          return c.json({ error: 'Failed to create user profile' }, 500);
        }
      }
    } catch (kvError) {
      console.log('KV store error during sign in:', kvError);
      return c.json({ error: 'Failed to retrieve user profile: ' + kvError.message }, 500);
    }
  } catch (error) {
    console.log('Sign in error (caught in try/catch):', error);
    console.log('Error stack:', error.stack);
    return c.json({ error: 'Internal server error: ' + error.message }, 500);
  }
});

// User profile endpoints
app.get("/make-server-96fea246/user/profile", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const profile = await kvStore.get(`user_profile_${user.id}`);
    if (!profile) {
      return c.json({ error: 'Profile not found' }, 404);
    }

    return c.json(profile);
  } catch (error) {
    console.log('Profile fetch error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

app.put("/make-server-96fea246/user/profile", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const updateData = await c.req.json();
    const currentProfile = await kvStore.get(`user_profile_${user.id}`);
    
    if (!currentProfile) {
      return c.json({ error: 'Profile not found' }, 404);
    }

    const updatedProfile = {
      ...currentProfile,
      ...updateData,
      updatedAt: new Date().toISOString()
    };

    await kvStore.set(`user_profile_${user.id}`, updatedProfile);
    return c.json(updatedProfile);
  } catch (error) {
    console.log('Profile update error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Cart endpoints
app.get("/make-server-96fea246/cart", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const cart = await kvStore.get(`cart_${user.id}`);
    return c.json(cart?.items || []);
  } catch (error) {
    console.log('Cart fetch error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

app.post("/make-server-96fea246/cart", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { items } = await c.req.json();
    
    await kvStore.set(`cart_${user.id}`, {
      items,
      updatedAt: new Date().toISOString()
    });

    return c.json({ success: true });
  } catch (error) {
    console.log('Cart save error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

app.delete("/make-server-96fea246/cart", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    await kvStore.set(`cart_${user.id}`, {
      items: [],
      updatedAt: new Date().toISOString()
    });

    return c.json({ success: true });
  } catch (error) {
    console.log('Cart clear error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Orders endpoints
app.post("/make-server-96fea246/orders", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const orderData = await c.req.json();
    const orderId = `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const order = {
      ...orderData,
      id: orderId,
      userId: user.id,
      placedAt: new Date().toISOString()
    };

    await kvStore.set(`order_${user.id}_${orderId}`, order);

    // Clear cart after order
    await kvStore.set(`cart_${user.id}`, {
      items: [],
      updatedAt: new Date().toISOString()
    });

    return c.json({ orderId });
  } catch (error) {
    console.log('Order creation error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

app.get("/make-server-96fea246/orders", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const orders = await kvStore.getByPrefix(`order_${user.id}_`);
    const sortedOrders = orders.sort((a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime());
    
    return c.json(sortedOrders);
  } catch (error) {
    console.log('Orders fetch error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

app.put("/make-server-96fea246/orders/:orderId", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const orderId = c.req.param('orderId');
    const updateData = await c.req.json();
    
    const currentOrder = await kvStore.get(`order_${user.id}_${orderId}`);
    if (!currentOrder) {
      return c.json({ error: 'Order not found' }, 404);
    }

    const updatedOrder = {
      ...currentOrder,
      ...updateData,
      updatedAt: new Date().toISOString()
    };

    await kvStore.set(`order_${user.id}_${orderId}`, updatedOrder);
    return c.json(updatedOrder);
  } catch (error) {
    console.log('Order update error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Points activity endpoints
app.post("/make-server-96fea246/points/activity", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const activityData = await c.req.json();
    const activityId = `activity_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const activity = {
      ...activityData,
      id: activityId,
      date: new Date().toISOString()
    };

    await kvStore.set(`points_activity_${user.id}_${activityId}`, activity);
    return c.json({ activityId });
  } catch (error) {
    console.log('Points activity creation error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

app.get("/make-server-96fea246/points/activity", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const activities = await kvStore.getByPrefix(`points_activity_${user.id}_`);
    const sortedActivities = activities.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    return c.json(sortedActivities);
  } catch (error) {
    console.log('Points activity fetch error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Bill upload endpoints
app.post("/make-server-96fea246/bills/upload", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const formData = await c.req.formData();
    const file = formData.get('file') as File;
    const vendorName = formData.get('vendorName') as string;
    const amount = parseFloat(formData.get('amount') as string);
    const pointsEarned = parseInt(formData.get('pointsEarned') as string);

    if (!file) {
      return c.json({ error: 'No file provided' }, 400);
    }

    // Upload file to Supabase Storage
    const fileName = `${user.id}/${Date.now()}_${file.name}`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from(bucketName)
      .upload(fileName, file);

    if (uploadError) {
      console.log('File upload error:', uploadError);
      return c.json({ error: 'File upload failed' }, 500);
    }

    // Create signed URL for the uploaded file
    const { data: urlData } = await supabase.storage
      .from(bucketName)
      .createSignedUrl(fileName, 60 * 60 * 24 * 365); // 1 year expiry

    const billId = `bill_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const billData = {
      id: billId,
      vendorName,
      amount,
      pointsEarned,
      imageUrl: urlData?.signedUrl,
      imagePath: fileName,
      uploadedAt: new Date().toISOString()
    };

    await kvStore.set(`bill_${user.id}_${billId}`, billData);

    return c.json({ billId, imageUrl: urlData?.signedUrl });
  } catch (error) {
    console.log('Bill upload error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

app.get("/make-server-96fea246/bills", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const bills = await kvStore.getByPrefix(`bill_${user.id}_`);
    
    // Create fresh signed URLs for each bill
    const billsWithUrls = await Promise.all(bills.map(async (bill) => {
      if (bill.imagePath) {
        const { data: urlData } = await supabase.storage
          .from(bucketName)
          .createSignedUrl(bill.imagePath, 60 * 60 * 24); // 24 hour expiry
        
        return {
          ...bill,
          imageUrl: urlData?.signedUrl
        };
      }
      return bill;
    }));

    const sortedBills = billsWithUrls.sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());
    
    return c.json(sortedBills);
  } catch (error) {
    console.log('Bills fetch error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

app.put("/make-server-96fea246/bills/:billId", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const billId = c.req.param('billId');
    const updateData = await c.req.json();
    
    const currentBill = await kvStore.get(`bill_${user.id}_${billId}`);
    if (!currentBill) {
      return c.json({ error: 'Bill not found' }, 404);
    }

    const updatedBill = {
      ...currentBill,
      ...updateData,
      updatedAt: new Date().toISOString()
    };

    await kvStore.set(`bill_${user.id}_${billId}`, updatedBill);
    return c.json(updatedBill);
  } catch (error) {
    console.log('Bill update error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Vendor Authentication endpoints
app.post("/make-server/vendor/signup", async (c) => {
  try {
    console.log('Vendor signup request received');
    const requestBody = await c.req.json();
    console.log('Vendor request body:', requestBody);
    
    const { email, password, businessName, ownerName, phone, category, address } = requestBody;
    
    if (!email || !password || !businessName || !ownerName || !phone || !category || !address) {
      console.log('Missing required fields for vendor signup');
      return c.json({ error: 'Missing required fields' }, 400);
    }

    console.log('Creating vendor with admin.createUser');
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { 
        name: ownerName, 
        phone, 
        businessName, 
        category, 
        address,
        userType: 'vendor'
      },
      email_confirm: true
    });

    if (error) {
      console.log('Supabase vendor auth error:', error);
      
      if (error.message.includes('already been registered') || error.message.includes('already registered')) {
        return c.json({ error: 'A vendor with this email already exists. Please sign in instead.' }, 409);
      }
      
      return c.json({ error: error.message }, 400);
    }

    if (!data?.user) {
      console.log('No vendor data returned from Supabase');
      return c.json({ error: 'Failed to create vendor' }, 500);
    }

    console.log('Vendor created successfully:', data.user.id);

    // Create vendor profile
    const vendorProfile = {
      id: data.user.id,
      businessName,
      ownerName,
      email,
      phone,
      category,
      address,
      isVerified: false,
      rating: 4.5,
      totalOrders: 0,
      totalRevenue: 0,
      isActive: true,
      deliveryRadius: 5, // km
      minimumOrder: 100, // rupees
      deliveryFee: 40,
      avgPreparationTime: 30, // minutes
      specializations: [],
      certifications: [],
      createdAt: new Date().toISOString()
    };

    console.log('Saving vendor profile to KV store');
    try {
      await kvStore.set(`vendor_profile_${data.user.id}`, vendorProfile);
      console.log('Vendor profile saved successfully');
    } catch (kvError) {
      console.log('KV store error saving vendor profile:', kvError);
      return c.json({ error: 'Failed to save vendor profile' }, 500);
    }

    // Sign in the vendor to get access token
    console.log('Signing in the newly created vendor to get access token');
    
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError || !signInData?.session) {
      console.log('Failed to sign in newly created vendor:', signInError?.message);
      return c.json({ 
        profile: vendorProfile,
        message: 'Vendor account created successfully. Please sign in to continue.' 
      });
    }

    console.log('Vendor signup and auto sign-in completed successfully');
    return c.json({ 
      profile: vendorProfile,
      access_token: signInData.session.access_token 
    });
  } catch (error) {
    console.log('Vendor signup error (caught in try/catch):', error);
    console.log('Error stack:', error.stack);
    return c.json({ error: 'Internal server error: ' + error.message }, 500);
  }
});

app.post("/make-server/vendor/signin", async (c) => {
  try {
    console.log('Vendor sign in request received');
    const requestBody = await c.req.json();
    console.log('Vendor sign in request body:', { email: requestBody.email, password: '[REDACTED]' });
    
    const { email, password } = requestBody;
    
    if (!email || !password) {
      console.log('Missing email or password for vendor');
      return c.json({ error: 'Email and password are required' }, 400);
    }

    console.log('Attempting vendor sign in with Supabase');
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.log('Supabase vendor sign in error:', error);
      return c.json({ error: error.message }, 401);
    }

    if (!data?.user || !data?.session) {
      console.log('No vendor or session data returned');
      return c.json({ error: 'Vendor sign in failed - no user data' }, 401);
    }

    console.log('Vendor signed in successfully:', data.user.id);

    // Get vendor profile
    try {
      let profile = await kvStore.get(`vendor_profile_${data.user.id}`);
      
      if (profile) {
        console.log('Vendor profile found');
        
        console.log('Vendor sign in completed successfully');
        return c.json({ 
          profile: profile,
          access_token: data.session.access_token 
        });
      } else {
        console.log('Vendor profile not found in KV store');
        return c.json({ error: 'Vendor profile not found. Please contact support.' }, 404);
      }
    } catch (kvError) {
      console.log('KV store error during vendor sign in:', kvError);
      return c.json({ error: 'Failed to retrieve vendor profile: ' + kvError.message }, 500);
    }
  } catch (error) {
    console.log('Vendor sign in error (caught in try/catch):', error);
    console.log('Error stack:', error.stack);
    return c.json({ error: 'Internal server error: ' + error.message }, 500);
  }
});

// Vendor profile endpoints
app.get("/make-server/vendor/profile", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const profile = await kvStore.get(`vendor_profile_${user.id}`);
    if (!profile) {
      return c.json({ error: 'Vendor profile not found' }, 404);
    }

    return c.json(profile);
  } catch (error) {
    console.log('Vendor profile fetch error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

app.put("/make-server/vendor/profile", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const updateData = await c.req.json();
    const currentProfile = await kvStore.get(`vendor_profile_${user.id}`);
    
    if (!currentProfile) {
      return c.json({ error: 'Vendor profile not found' }, 404);
    }

    const updatedProfile = {
      ...currentProfile,
      ...updateData,
      updatedAt: new Date().toISOString()
    };

    await kvStore.set(`vendor_profile_${user.id}`, updatedProfile);
    return c.json(updatedProfile);
  } catch (error) {
    console.log('Vendor profile update error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Vendor product endpoints
app.post("/make-server/vendor/products", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const productData = await c.req.json();
    const productId = `product_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const product = {
      ...productData,
      id: productId,
      vendorId: user.id,
      createdAt: new Date().toISOString()
    };

    await kvStore.set(`vendor_product_${user.id}_${productId}`, product);
    return c.json({ productId });
  } catch (error) {
    console.log('Vendor product creation error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

app.get("/make-server/vendor/products", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const products = await kvStore.getByPrefix(`vendor_product_${user.id}_`);
    return c.json(products);
  } catch (error) {
    console.log('Vendor products fetch error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

app.put("/make-server/vendor/products/:productId", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const productId = c.req.param('productId');
    const updateData = await c.req.json();
    
    const currentProduct = await kvStore.get(`vendor_product_${user.id}_${productId}`);
    if (!currentProduct) {
      return c.json({ error: 'Product not found' }, 404);
    }

    const updatedProduct = {
      ...currentProduct,
      ...updateData,
      updatedAt: new Date().toISOString()
    };

    await kvStore.set(`vendor_product_${user.id}_${productId}`, updatedProduct);
    return c.json(updatedProduct);
  } catch (error) {
    console.log('Vendor product update error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

app.put("/make-server/vendor/products/:productId/availability", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const productId = c.req.param('productId');
    const { isAvailable } = await c.req.json();
    
    const currentProduct = await kvStore.get(`vendor_product_${user.id}_${productId}`);
    if (!currentProduct) {
      return c.json({ error: 'Product not found' }, 404);
    }

    const updatedProduct = {
      ...currentProduct,
      isAvailable,
      updatedAt: new Date().toISOString()
    };

    await kvStore.set(`vendor_product_${user.id}_${productId}`, updatedProduct);
    return c.json({ success: true });
  } catch (error) {
    console.log('Product availability update error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Vendor order endpoints
app.get("/make-server/vendor/orders", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const orders = await kvStore.getByPrefix(`vendor_order_${user.id}_`);
    const sortedOrders = orders.sort((a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime());
    
    return c.json(sortedOrders);
  } catch (error) {
    console.log('Vendor orders fetch error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

app.post("/make-server/vendor/orders/:orderId/accept", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const orderId = c.req.param('orderId');
    
    const order = await kvStore.get(`vendor_order_${user.id}_${orderId}`);
    if (!order) {
      return c.json({ error: 'Order not found' }, 404);
    }

    const updatedOrder = {
      ...order,
      status: 'confirmed',
      confirmedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await kvStore.set(`vendor_order_${user.id}_${orderId}`, updatedOrder);
    return c.json({ success: true });
  } catch (error) {
    console.log('Order accept error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

app.post("/make-server/vendor/orders/:orderId/reject", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const orderId = c.req.param('orderId');
    const { reason } = await c.req.json();
    
    const order = await kvStore.get(`vendor_order_${user.id}_${orderId}`);
    if (!order) {
      return c.json({ error: 'Order not found' }, 404);
    }

    const updatedOrder = {
      ...order,
      status: 'cancelled',
      rejectionReason: reason,
      rejectedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await kvStore.set(`vendor_order_${user.id}_${orderId}`, updatedOrder);
    return c.json({ success: true });
  } catch (error) {
    console.log('Order reject error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

app.post("/make-server/vendor/orders/:orderId/ready", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const orderId = c.req.param('orderId');
    
    const order = await kvStore.get(`vendor_order_${user.id}_${orderId}`);
    if (!order) {
      return c.json({ error: 'Order not found' }, 404);
    }

    const updatedOrder = {
      ...order,
      status: 'out_for_delivery',
      readyAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await kvStore.set(`vendor_order_${user.id}_${orderId}`, updatedOrder);
    return c.json({ success: true });
  } catch (error) {
    console.log('Order ready error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Vendor analytics endpoint
app.get("/make-server/vendor/analytics", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const orders = await kvStore.getByPrefix(`vendor_order_${user.id}_`);
    const products = await kvStore.getByPrefix(`vendor_product_${user.id}_`);
    
    // Calculate analytics
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + (order.vendorEarnings || order.total * 0.85), 0);
    const totalCommission = orders.reduce((sum, order) => sum + (order.commissionAmount || order.total * 0.15), 0);
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    const ordersByStatus = orders.reduce((acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1;
      return acc;
    }, {});

    const analytics = {
      totalOrders,
      totalRevenue,
      totalCommission,
      averageOrderValue,
      topSellingProducts: [], // Would need more complex calculation
      ordersByStatus,
      revenueByDay: [], // Would need date-based grouping
      customerSatisfaction: {
        averageRating: 4.5,
        totalReviews: 45,
        ratingDistribution: { 5: 30, 4: 10, 3: 3, 2: 1, 1: 1 }
      }
    };

    return c.json(analytics);
  } catch (error) {
    console.log('Vendor analytics error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Clear all user data endpoint
app.delete("/make-server/user/data", async (c) => {
  try {
    const user = await verifyAuth(c.req.header('Authorization'));
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    // Get all user data keys
    const orderKeys = await kvStore.getByPrefix(`order_${user.id}_`);
    const billKeys = await kvStore.getByPrefix(`bill_${user.id}_`);
    const activityKeys = await kvStore.getByPrefix(`points_activity_${user.id}_`);

    // Delete all data
    const deletePromises = [
      ...orderKeys.map(order => kvStore.del(`order_${user.id}_${order.id}`)),
      ...billKeys.map(bill => kvStore.del(`bill_${user.id}_${bill.id}`)),
      ...activityKeys.map(activity => kvStore.del(`points_activity_${user.id}_${activity.id}`)),
      kvStore.del(`cart_${user.id}`)
    ];

    await Promise.all(deletePromises);

    // Reset user profile to initial state
    const resetProfile = {
      id: user.id,
      name: user.user_metadata?.name || '',
      email: user.email || '',
      phone: user.user_metadata?.phone || '',
      points: 100,
      pointsLifetime: 100,
      pointsTier: 'bronze',
      streakDays: 0,
      lastLoginDate: new Date().toISOString(),
      address: '',
      updatedAt: new Date().toISOString()
    };

    await kvStore.set(`user_profile_${user.id}`, resetProfile);

    // Create fresh welcome bonus activity
    const welcomeActivity = {
      id: `activity_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: 'earned',
      amount: 100,
      source: 'bonus',
      description: 'Welcome bonus for joining SwaDesi!',
      date: new Date().toISOString()
    };

    await kvStore.set(`points_activity_${user.id}_${welcomeActivity.id}`, welcomeActivity);

    return c.json({ success: true, message: 'All user data cleared successfully' });
  } catch (error) {
    console.log('Data clear error:', error);
    return c.json({ error: 'Internal server error' }, 500);
  }
});

// Admin endpoint to delete a user completely (for cleaning up test users)
app.delete("/make-server/admin/user/:email", async (c) => {
  try {
    const email = c.req.param('email');
    
    if (!email) {
      return c.json({ error: 'Email parameter required' }, 400);
    }

    // Find and delete user from Supabase auth
    const { data: users, error: listError } = await supabase.auth.admin.listUsers();
    
    if (listError) {
      console.log('Error listing users:', listError);
      return c.json({ error: 'Failed to list users' }, 500);
    }

    const userToDelete = users.users.find(u => u.email === email);
    
    if (!userToDelete) {
      return c.json({ error: 'User not found' }, 404);
    }

    // Delete user from Supabase auth
    const { error: deleteError } = await supabase.auth.admin.deleteUser(userToDelete.id);
    
    if (deleteError) {
      console.log('Error deleting user from auth:', deleteError);
      return c.json({ error: 'Failed to delete user from auth' }, 500);
    }

    // Clean up user data from KV store
    try {
      const orderKeys = await kvStore.getByPrefix(`order_${userToDelete.id}_`);
      const billKeys = await kvStore.getByPrefix(`bill_${userToDelete.id}_`);
      const activityKeys = await kvStore.getByPrefix(`points_activity_${userToDelete.id}_`);

      const deletePromises = [
        ...orderKeys.map(order => kvStore.del(`order_${userToDelete.id}_${order.id}`)),
        ...billKeys.map(bill => kvStore.del(`bill_${userToDelete.id}_${bill.id}`)),
        ...activityKeys.map(activity => kvStore.del(`points_activity_${userToDelete.id}_${activity.id}`)),
        kvStore.del(`cart_${userToDelete.id}`),
        kvStore.del(`user_profile_${userToDelete.id}`)
      ];

      await Promise.all(deletePromises);
    } catch (kvError) {
      console.log('Error cleaning up KV data:', kvError);
      // Don't fail the request for this
    }

    return c.json({ 
      success: true, 
      message: `User ${email} deleted successfully`,
      userId: userToDelete.id 
    });
  } catch (error) {
    console.log('Admin user delete error:', error);
    return c.json({ error: 'Internal server error: ' + error.message }, 500);
  }
});

Deno.serve(app.fetch);