# 🎵 Freedom Naija Radio

A Gen-Z focused radio and social engagement platform that streams live Naija music via Icecast and enables users to interact, share, and connect within the app.

## 🌐 Live URLs

- **Development**: https://3000-iz4dt3b9byehadjlfxz55-18e660f9.sandbox.novita.ai
- **Production**: (Will be available after Cloudflare Pages deployment)
- **API Base**: `/api/`

## ✨ Features

### ✅ Currently Implemented

- **🎧 Live Radio Streaming**
  - Integrated with Icecast server (`http://69.197.134.188:8000/live`)
  - Real-time "Now Playing" metadata
  - Volume control and play/pause functionality
  - Listener count display
  - Animated waveform visualizer
  - Background playback support
  - Mini player (always visible)

- **👥 Social Feed**
  - Post text and images
  - Like and comment on posts
  - Real-time feed updates
  - User profiles with avatars
  - Timestamp display

- **🔐 User Authentication**
  - Email/password sign-in (mock implementation)
  - Google and Apple sign-in UI (ready for integration)
  - User profile management
  - Session persistence (localStorage)
  - Avatar and bio support

- **💬 Messaging System**
  - 1-on-1 chat interface
  - Message history
  - Unread message indicators
  - Real-time chat UI (ready for WebSocket integration)

- **⚙️ Admin Panel**
  - Stream URL configuration
  - Active listener statistics
  - User management interface
  - Content moderation tools
  - Dashboard with key metrics

- **🎨 Gen-Z Afro-Urban Design**
  - Dark mode first
  - Naija color scheme (Gold, Green, Red, Black)
  - Smooth animations and transitions
  - Mobile-responsive design
  - Progressive Web App (PWA) ready
  - Custom scrollbars and UI elements

### 🚧 Not Yet Implemented

- **Supabase Integration**
  - Database for posts, users, and messages
  - Real-time subscriptions for live updates
  - Authentication with OAuth providers
  - File storage for avatars and images

- **Real-time Features**
  - Live chat with Supabase Realtime
  - Real-time post updates
  - Push notifications

- **Advanced Social Features**
  - Follow/unfollow users
  - Hashtag support
  - Post sharing and reposting
  - Comment threads
  - Image uploads with Cloudinary

## 📡 API Endpoints

### Health Check
```bash
GET /api/health
Response: { "status": "ok", "timestamp": "2025-10-22T12:00:00.000Z" }
```

### Radio Stream
```bash
GET /api/radio/stream
Response: {
  "streamUrl": "http://69.197.134.188:8000/live",
  "station": "Freedom Naija Radio",
  "status": "live"
}
```

### Now Playing
```bash
GET /api/radio/now-playing
Response: {
  "title": "Current Song Title",
  "listeners": 0,
  "bitrate": 128
}
```

## 🏗️ Tech Stack

- **Frontend**: React 18 (inline in HTML via CDN)
- **Backend**: Hono (TypeScript framework for Cloudflare Workers)
- **Deployment**: Cloudflare Pages/Workers
- **Styling**: Tailwind CSS (CDN)
- **Icons**: Font Awesome
- **Audio**: HTML5 Audio API
- **State Management**: React Hooks (useState, useEffect)
- **Database** (Planned): Supabase PostgreSQL
- **Auth** (Planned): Supabase Auth
- **Storage** (Planned): Supabase Storage

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Icecast server (for streaming)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd webapp

# Install dependencies
npm install

# Build the application
npm run build

# Start development server
npm run dev:sandbox
# Or use PM2
pm2 start ecosystem.config.cjs
```

### Environment Variables

Create a `.dev.vars` file for local development:

```env
# Future Supabase configuration
SUPABASE_URL=your-supabase-url
SUPABASE_ANON_KEY=your-supabase-anon-key
```

## 📱 PWA Installation

The app is installable as a Progressive Web App on mobile devices:

1. Open the app in a mobile browser
2. Tap "Add to Home Screen"
3. Launch like a native app with full-screen experience

## 🎯 Recommended Next Steps

### Phase 1: Supabase Integration
1. Set up Supabase project
2. Create database schema (users, posts, comments, messages)
3. Implement Supabase Auth
4. Connect real-time subscriptions
5. Add file upload with Supabase Storage

### Phase 2: Enhanced Social Features
1. Implement full CRUD for posts
2. Add comment threads
3. Implement follow/unfollow
4. Add hashtag support
5. Implement post sharing

### Phase 3: Real-time Chat
1. Integrate Supabase Realtime for messaging
2. Add typing indicators
3. Implement group chats
4. Add message reactions
5. File sharing in messages

### Phase 4: Advanced Admin Features
1. User role management
2. Content moderation dashboard
3. Analytics and reporting
4. Stream schedule management
5. Playlist management

### Phase 5: Performance & Polish
1. Add service worker for offline support
2. Implement lazy loading
3. Optimize bundle size
4. Add error boundaries
5. Implement analytics tracking

## 🔧 Development Commands

```bash
# Development
npm run dev                  # Vite dev server
npm run dev:sandbox          # Wrangler dev server (sandbox)
npm run build                # Build for production
npm run preview              # Preview production build

# PM2 Management
pm2 start ecosystem.config.cjs   # Start with PM2
pm2 logs freedom-naija-radio     # View logs
pm2 restart freedom-naija-radio  # Restart app
pm2 stop freedom-naija-radio     # Stop app
pm2 delete freedom-naija-radio   # Remove from PM2

# Deployment
npm run deploy               # Deploy to Cloudflare Pages
npm run deploy:prod          # Deploy to production

# Utilities
npm run clean-port           # Kill processes on port 3000
npm run test                 # Test local server
```

## 📂 Project Structure

```
webapp/
├── src/
│   ├── index.tsx            # Main Hono app with inline React
│   ├── client.tsx           # Client-side entry (unused currently)
│   └── components/          # React components (for reference)
│       ├── App.tsx
│       ├── RadioPlayer.tsx
│       ├── SocialFeed.tsx
│       ├── Messaging.tsx
│       ├── UserProfile.tsx
│       ├── AuthModal.tsx
│       ├── Navigation.tsx
│       └── AdminPanel.tsx
├── public/
│   └── static/
│       ├── style.css        # Custom CSS and animations
│       ├── manifest.json    # PWA manifest
│       └── app.js           # Client entry (reference)
├── dist/                    # Build output
├── ecosystem.config.cjs     # PM2 configuration
├── vite.config.ts           # Vite configuration
├── wrangler.jsonc           # Cloudflare Workers config
├── package.json             # Dependencies and scripts
└── README.md                # This file
```

## 🎨 Design System

### Colors
- **Naija Gold**: `#FFD700` - Primary accent
- **Naija Green**: `#008751` - Success states
- **Naija Red**: `#DC143C` - Interactive elements
- **Naija Black**: `#0A0A0A` - Background
- **Naija Gray**: `#1E1E1E` - Cards and surfaces

### Typography
- System fonts with fallbacks
- Headings: Bold, large sizes
- Body: Regular weight, good line-height

### Components
- Rounded corners (8px-16px)
- Gradient buttons (Red to Gold)
- Card-based layouts
- Smooth transitions (200-300ms)
- Hover effects and animations

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Icecast server for audio streaming
- Tailwind CSS for styling
- Font Awesome for icons
- Cloudflare for edge deployment
- Supabase for backend services (planned)

## 📞 Support

For issues, questions, or feedback:
- Open an issue on GitHub
- Contact the development team

---

**Built with ❤️ for the Naija community**

🎵 Stream. Connect. Vibe. 🎵
