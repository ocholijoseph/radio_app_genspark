# 🔧 Supabase Integration Guide

This guide will help you integrate Supabase for database, authentication, storage, and real-time features.

## 📋 Prerequisites

1. Create a Supabase account at [supabase.com](https://supabase.com)
2. Create a new Supabase project
3. Note down your project URL and anon key

## 🗄️ Database Schema

### Users Table

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE NOT NULL,
  avatar TEXT,
  bio TEXT,
  role TEXT DEFAULT 'listener',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view all profiles" 
  ON users FOR SELECT 
  USING (true);

CREATE POLICY "Users can update own profile" 
  ON users FOR UPDATE 
  USING (auth.uid() = id);
```

### Posts Table

```sql
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  image TEXT,
  likes INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_posts_user_id ON posts(user_id);
CREATE INDEX idx_posts_created_at ON posts(created_at DESC);

-- Enable RLS
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Anyone can view posts" 
  ON posts FOR SELECT 
  USING (true);

CREATE POLICY "Users can create posts" 
  ON posts FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own posts" 
  ON posts FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own posts" 
  ON posts FOR DELETE 
  USING (auth.uid() = user_id);
```

### Likes Table

```sql
CREATE TABLE likes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, post_id)
);

CREATE INDEX idx_likes_post_id ON likes(post_id);
CREATE INDEX idx_likes_user_id ON likes(user_id);

-- Enable RLS
ALTER TABLE likes ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Anyone can view likes" 
  ON likes FOR SELECT 
  USING (true);

CREATE POLICY "Users can like posts" 
  ON likes FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can unlike posts" 
  ON likes FOR DELETE 
  USING (auth.uid() = user_id);
```

### Comments Table

```sql
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_comments_post_id ON comments(post_id);
CREATE INDEX idx_comments_user_id ON comments(user_id);

-- Enable RLS
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Anyone can view comments" 
  ON comments FOR SELECT 
  USING (true);

CREATE POLICY "Users can create comments" 
  ON comments FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own comments" 
  ON comments FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own comments" 
  ON comments FOR DELETE 
  USING (auth.uid() = user_id);
```

### Messages Table

```sql
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
  receiver_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_messages_sender_id ON messages(sender_id);
CREATE INDEX idx_messages_receiver_id ON messages(receiver_id);
CREATE INDEX idx_messages_created_at ON messages(created_at DESC);

-- Enable RLS
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view own messages" 
  ON messages FOR SELECT 
  USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

CREATE POLICY "Users can send messages" 
  ON messages FOR INSERT 
  WITH CHECK (auth.uid() = sender_id);

CREATE POLICY "Users can update received messages" 
  ON messages FOR UPDATE 
  USING (auth.uid() = receiver_id);
```

### Followers Table

```sql
CREATE TABLE followers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  follower_id UUID REFERENCES users(id) ON DELETE CASCADE,
  following_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(follower_id, following_id)
);

CREATE INDEX idx_followers_follower_id ON followers(follower_id);
CREATE INDEX idx_followers_following_id ON followers(following_id);

-- Enable RLS
ALTER TABLE followers ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Anyone can view follows" 
  ON followers FOR SELECT 
  USING (true);

CREATE POLICY "Users can follow others" 
  ON followers FOR INSERT 
  WITH CHECK (auth.uid() = follower_id);

CREATE POLICY "Users can unfollow" 
  ON followers FOR DELETE 
  USING (auth.uid() = follower_id);
```

### Stream Config Table

```sql
CREATE TABLE stream_config (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  stream_url TEXT NOT NULL,
  station_name TEXT DEFAULT 'Freedom Naija Radio',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default config
INSERT INTO stream_config (stream_url) VALUES ('http://69.197.134.188:8000/live');

-- Enable RLS
ALTER TABLE stream_config ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Anyone can view stream config" 
  ON stream_config FOR SELECT 
  USING (true);

CREATE POLICY "Only admins can update stream config" 
  ON stream_config FOR UPDATE 
  USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.id = auth.uid() 
      AND users.role = 'admin'
    )
  );
```

## 🔑 Environment Configuration

### Local Development (.dev.vars)

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
```

### Cloudflare Pages (Production)

```bash
# Set secrets for production
npx wrangler pages secret put SUPABASE_URL
npx wrangler pages secret put SUPABASE_ANON_KEY
```

## 📦 Update wrangler.jsonc

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "freedom-naija-radio",
  "compatibility_date": "2025-10-22",
  "pages_build_output_dir": "./dist",
  "compatibility_flags": ["nodejs_compat"],
  "vars": {
    "SUPABASE_URL": "https://your-project.supabase.co",
    "SUPABASE_ANON_KEY": "your-anon-key"
  }
}
```

## 🔧 Backend Integration Example

Update `src/index.tsx` to add Supabase endpoints:

```typescript
import { createClient } from '@supabase/supabase-js'

// In your Hono app
app.post('/api/posts', async (c) => {
  const supabase = createClient(
    c.env.SUPABASE_URL,
    c.env.SUPABASE_ANON_KEY
  )
  
  const { content, image } = await c.req.json()
  const token = c.req.header('Authorization')?.replace('Bearer ', '')
  
  if (token) {
    supabase.auth.setSession({ access_token: token, refresh_token: '' })
  }
  
  const { data, error } = await supabase
    .from('posts')
    .insert({ content, image })
    .select()
    .single()
  
  if (error) return c.json({ error: error.message }, 400)
  return c.json(data)
})

app.get('/api/posts', async (c) => {
  const supabase = createClient(
    c.env.SUPABASE_URL,
    c.env.SUPABASE_ANON_KEY
  )
  
  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      users:user_id (username, avatar),
      likes (count)
    `)
    .order('created_at', { ascending: false })
    .limit(20)
  
  if (error) return c.json({ error: error.message }, 400)
  return c.json(data)
})
```

## 🎨 Frontend Integration Example

Update your inline React app to use Supabase:

```javascript
// In the HTML template
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>

<script type="module">
  const { createClient } = supabase;
  
  // Initialize Supabase client
  const supabaseClient = createClient(
    'SUPABASE_URL',
    'SUPABASE_ANON_KEY'
  );

  // Auth functions
  async function signIn(email, password) {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password
    });
    return { data, error };
  }

  async function signUp(email, password, username) {
    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: { username }
      }
    });
    return { data, error };
  }

  // Real-time subscription
  const channel = supabaseClient
    .channel('posts')
    .on('postgres_changes', 
      { event: 'INSERT', schema: 'public', table: 'posts' },
      (payload) => {
        console.log('New post:', payload.new);
        // Update your posts state
      }
    )
    .subscribe();
</script>
```

## 🔐 Authentication Setup

### Enable Email Authentication

1. Go to Supabase Dashboard → Authentication → Providers
2. Enable Email provider
3. Configure email templates (optional)

### Enable OAuth Providers

1. Go to Authentication → Providers
2. Enable Google:
   - Create OAuth app in Google Cloud Console
   - Add credentials to Supabase
3. Enable Apple:
   - Create Apple Sign In service
   - Add credentials to Supabase

## 📦 Storage Setup

### Create Buckets

```sql
-- Avatars bucket
INSERT INTO storage.buckets (id, name, public) 
VALUES ('avatars', 'avatars', true);

-- Post images bucket
INSERT INTO storage.buckets (id, name, public) 
VALUES ('post-images', 'post-images', true);
```

### Storage Policies

```sql
-- Avatars bucket policies
CREATE POLICY "Anyone can view avatars" 
  ON storage.objects FOR SELECT 
  USING (bucket_id = 'avatars');

CREATE POLICY "Users can upload own avatar" 
  ON storage.objects FOR INSERT 
  WITH CHECK (
    bucket_id = 'avatars' AND 
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Post images policies
CREATE POLICY "Anyone can view post images" 
  ON storage.objects FOR SELECT 
  USING (bucket_id = 'post-images');

CREATE POLICY "Authenticated users can upload post images" 
  ON storage.objects FOR INSERT 
  WITH CHECK (bucket_id = 'post-images' AND auth.role() = 'authenticated');
```

## 🔄 Real-time Features

### Subscribe to Posts

```javascript
supabaseClient
  .channel('posts')
  .on('postgres_changes', 
    { event: '*', schema: 'public', table: 'posts' },
    (payload) => {
      console.log('Change received!', payload)
    }
  )
  .subscribe()
```

### Subscribe to Messages

```javascript
supabaseClient
  .channel('messages')
  .on('postgres_changes', 
    { 
      event: 'INSERT', 
      schema: 'public', 
      table: 'messages',
      filter: `receiver_id=eq.${userId}`
    },
    (payload) => {
      console.log('New message!', payload)
    }
  )
  .subscribe()
```

## 🧪 Testing

1. Run database migrations in Supabase SQL Editor
2. Add test data manually
3. Test authentication flow
4. Test CRUD operations
5. Test real-time subscriptions

## 📚 Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [Real-time](https://supabase.com/docs/guides/realtime)
- [Storage](https://supabase.com/docs/guides/storage)

## ⚠️ Important Notes

1. Always use environment variables for Supabase credentials
2. Enable RLS (Row Level Security) on all tables
3. Test policies thoroughly before production
4. Use Supabase client-side for auth, server-side for sensitive operations
5. Implement proper error handling
6. Set up database backups
7. Monitor usage and quotas

## 🚀 Next Steps

1. Set up Supabase project
2. Run database migrations
3. Configure authentication providers
4. Set up storage buckets
5. Update backend API routes
6. Update frontend to use Supabase client
7. Test end-to-end flows
8. Deploy to production
