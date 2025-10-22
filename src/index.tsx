import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Enable CORS for API routes
app.use('/api/*', cors())

// Serve static files
app.use('/static/*', serveStatic({ root: './public' }))

// API Routes
app.get('/api/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.get('/api/radio/stream', (c) => {
  return c.json({
    streamUrl: 'http://69.197.134.188:8000/live',
    station: 'Freedom Naija Radio',
    status: 'live'
  })
})

app.get('/api/radio/now-playing', async (c) => {
  try {
    // Fetch metadata from Icecast server
    const response = await fetch('http://69.197.134.188:8000/status-json.xsl')
    const data = await response.json()
    
    return c.json({
      title: data?.icestats?.source?.title || 'Live Stream',
      listeners: data?.icestats?.source?.listeners || 0,
      bitrate: data?.icestats?.source?.bitrate || 128
    })
  } catch (error) {
    return c.json({
      title: 'Freedom Naija Radio - Live',
      listeners: 0,
      bitrate: 128
    })
  }
})

// Main route - serve React app
app.get('*', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Freedom Naija Radio - Gen-Z Radio & Social Platform</title>
        <meta name="description" content="Stream live Naija music and connect with the community">
        <meta name="theme-color" content="#000000">
        
        <!-- PWA Meta Tags -->
        <link rel="manifest" href="/static/manifest.json">
        <meta name="apple-mobile-web-app-capable" content="yes">
        <meta name="apple-mobile-web-app-status-bar-style" content="black">
        <meta name="apple-mobile-web-app-title" content="Freedom Naija">
        
        <!-- Tailwind CSS -->
        <script src="https://cdn.tailwindcss.com"></script>
        
        <!-- Font Awesome Icons -->
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        
        <!-- Custom Styles -->
        <link href="/static/style.css" rel="stylesheet">
        
        <!-- React from CDN -->
        <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
        <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
        
        <!-- Tailwind Config -->
        <script>
          tailwind.config = {
            darkMode: 'class',
            theme: {
              extend: {
                colors: {
                  'naija-gold': '#FFD700',
                  'naija-green': '#008751',
                  'naija-red': '#DC143C',
                  'naija-black': '#0A0A0A',
                  'naija-dark': '#121212',
                  'naija-gray': '#1E1E1E'
                }
              }
            }
          }
        </script>
    </head>
    <body class="bg-naija-black text-white dark">
        <div id="root"></div>
        
        <!-- Inline React App -->
        <script type="module">
          const { useState, useEffect, useRef } = React;
          const { createRoot } = ReactDOM;

          // Main App Component
          function App() {
            const [currentView, setCurrentView] = useState('radio');
            const [showAuthModal, setShowAuthModal] = useState(false);
            const [user, setUser] = useState(null);
            const [isPlaying, setIsPlaying] = useState(false);

            useEffect(() => {
              const storedUser = localStorage.getItem('user');
              if (storedUser) {
                setUser(JSON.parse(storedUser));
              }
            }, []);

            const handleLogin = (userData) => {
              setUser(userData);
              localStorage.setItem('user', JSON.stringify(userData));
              setShowAuthModal(false);
            };

            const handleLogout = () => {
              setUser(null);
              localStorage.removeItem('user');
            };

            return React.createElement('div', { className: 'min-h-screen bg-naija-black text-white' },
              React.createElement(Header, { user, setShowAuthModal }),
              React.createElement(MiniPlayer, { isPlaying, setIsPlaying }),
              React.createElement('main', { className: 'max-w-7xl mx-auto p-4 pb-24' },
                currentView === 'radio' && React.createElement(RadioPlayer, { isPlaying, setIsPlaying }),
                currentView === 'feed' && React.createElement(SocialFeed, { user }),
                currentView === 'profile' && React.createElement(UserProfile, { user, onLogout: handleLogout })
              ),
              React.createElement(Navigation, { currentView, setCurrentView, user }),
              showAuthModal && React.createElement(AuthModal, { onClose: () => setShowAuthModal(false), onLogin: handleLogin })
            );
          }

          // Header Component
          function Header({ user, setShowAuthModal }) {
            return React.createElement('header', { 
              className: 'bg-gradient-to-r from-naija-red via-naija-gold to-naija-green p-4 sticky top-0 z-50' 
            },
              React.createElement('div', { className: 'max-w-7xl mx-auto flex justify-between items-center' },
                React.createElement('div', { className: 'flex items-center space-x-3' },
                  React.createElement('i', { className: 'fas fa-broadcast-tower text-3xl' }),
                  React.createElement('div', null,
                    React.createElement('h1', { className: 'text-2xl font-bold' }, 'Freedom Naija Radio'),
                    React.createElement('p', { className: 'text-xs opacity-90' }, 'Stream. Connect. Vibe.')
                  )
                ),
                user 
                  ? React.createElement('div', { className: 'flex items-center space-x-4' },
                      React.createElement('img', { 
                        src: user.avatar || 'https://via.placeholder.com/40',
                        alt: user.username,
                        className: 'w-10 h-10 rounded-full border-2 border-white'
                      }),
                      React.createElement('span', { className: 'hidden md:inline' }, user.username)
                    )
                  : React.createElement('button', {
                      onClick: () => setShowAuthModal(true),
                      className: 'bg-white text-naija-black px-4 py-2 rounded-full font-bold hover:scale-105 transition'
                    }, 'Sign In')
              )
            );
          }

          // Mini Player Component
          function MiniPlayer({ isPlaying, setIsPlaying }) {
            const [nowPlaying, setNowPlaying] = useState('Loading...');
            
            useEffect(() => {
              fetch('/api/radio/now-playing')
                .then(r => r.json())
                .then(data => setNowPlaying(data.title));
              const interval = setInterval(() => {
                fetch('/api/radio/now-playing')
                  .then(r => r.json())
                  .then(data => setNowPlaying(data.title));
              }, 10000);
              return () => clearInterval(interval);
            }, []);

            return React.createElement('div', { 
              className: 'bg-naija-gray border-b border-gray-700 sticky top-[72px] z-40' 
            },
              React.createElement('div', { className: 'max-w-7xl mx-auto px-4 py-2 flex items-center space-x-4' },
                React.createElement('button', {
                  onClick: () => setIsPlaying(!isPlaying),
                  className: 'w-10 h-10 rounded-full bg-gradient-to-r from-naija-red to-naija-gold flex items-center justify-center hover:scale-110 transition'
                },
                  isPlaying 
                    ? React.createElement('i', { className: 'fas fa-pause' })
                    : React.createElement('i', { className: 'fas fa-play ml-1' })
                ),
                React.createElement('div', { className: 'flex-1 min-w-0' },
                  React.createElement('div', { className: 'text-sm font-semibold truncate' }, nowPlaying),
                  React.createElement('div', { className: 'text-xs text-gray-400' }, 'Freedom Naija Radio')
                )
              )
            );
          }

          // Radio Player Component
          function RadioPlayer({ isPlaying, setIsPlaying }) {
            const [volume, setVolume] = useState(0.7);
            const [nowPlaying, setNowPlaying] = useState('Loading...');
            const [listeners, setListeners] = useState(0);
            const audioRef = useRef(null);

            useEffect(() => {
              audioRef.current = new Audio('http://69.197.134.188:8000/live');
              audioRef.current.volume = volume;
              audioRef.current.crossOrigin = 'anonymous';
              
              return () => {
                if (audioRef.current) {
                  audioRef.current.pause();
                  audioRef.current.src = '';
                }
              };
            }, []);

            useEffect(() => {
              if (!audioRef.current) return;
              
              if (isPlaying) {
                audioRef.current.play().catch(console.error);
              } else {
                audioRef.current.pause();
              }
            }, [isPlaying]);

            useEffect(() => {
              fetch('/api/radio/now-playing')
                .then(r => r.json())
                .then(data => {
                  setNowPlaying(data.title);
                  setListeners(data.listeners);
                });
              
              const interval = setInterval(() => {
                fetch('/api/radio/now-playing')
                  .then(r => r.json())
                  .then(data => {
                    setNowPlaying(data.title);
                    setListeners(data.listeners);
                  });
              }, 10000);

              return () => clearInterval(interval);
            }, []);

            const handleVolumeChange = (e) => {
              const newVolume = parseFloat(e.target.value);
              setVolume(newVolume);
              if (audioRef.current) {
                audioRef.current.volume = newVolume;
              }
            };

            return React.createElement('div', { 
              className: 'bg-gradient-to-br from-naija-gray to-naija-black border border-gray-700 rounded-2xl p-8 max-w-md mx-auto'
            },
              // Waveform
              React.createElement('div', { className: 'flex justify-center items-end space-x-1 h-32 mb-8' },
                ...Array(20).fill(0).map((_, i) => 
                  React.createElement('div', {
                    key: i,
                    className: 'w-2 bg-gradient-to-t from-naija-red via-naija-gold to-naija-green rounded-full transition-all ' + (isPlaying ? 'animate-wave' : 'h-4'),
                    style: { animationDelay: i * 0.1 + 's', height: isPlaying ? (Math.random() * 100 + 20) + 'px' : '16px' }
                  })
                )
              ),
              // Now Playing
              React.createElement('div', { className: 'text-center mb-6' },
                React.createElement('p', { className: 'text-sm text-gray-400 uppercase tracking-wider mb-2' }, 'Now Playing'),
                React.createElement('h3', { className: 'text-xl font-bold text-naija-gold mb-2' }, nowPlaying),
                React.createElement('p', { className: 'text-sm text-gray-400' },
                  React.createElement('i', { className: 'fas fa-users mr-2' }),
                  listeners + ' listeners'
                )
              ),
              // Controls
              React.createElement('div', { className: 'space-y-6' },
                React.createElement('div', { className: 'flex justify-center' },
                  React.createElement('button', {
                    onClick: () => setIsPlaying(!isPlaying),
                    className: 'w-20 h-20 rounded-full bg-gradient-to-r from-naija-red to-naija-gold flex items-center justify-center hover:scale-110 transition shadow-lg shadow-naija-gold/50'
                  },
                    isPlaying 
                      ? React.createElement('i', { className: 'fas fa-pause text-3xl' })
                      : React.createElement('i', { className: 'fas fa-play text-3xl ml-2' })
                  )
                ),
                React.createElement('div', { className: 'flex items-center space-x-3' },
                  React.createElement('i', { className: 'fas fa-volume-down text-naija-gold' }),
                  React.createElement('input', {
                    type: 'range',
                    min: '0',
                    max: '1',
                    step: '0.01',
                    value: volume,
                    onChange: handleVolumeChange,
                    className: 'flex-1 accent-naija-gold'
                  }),
                  React.createElement('i', { className: 'fas fa-volume-up text-naija-gold' })
                )
              ),
              // Status
              React.createElement('div', { className: 'mt-6 text-center' },
                React.createElement('span', { 
                  className: 'inline-flex items-center px-3 py-1 rounded-full text-xs ' + 
                    (isPlaying ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400')
                },
                  React.createElement('span', { 
                    className: 'w-2 h-2 rounded-full mr-2 ' + 
                      (isPlaying ? 'bg-green-400 animate-pulse' : 'bg-gray-400')
                  }),
                  isPlaying ? 'LIVE' : 'OFFLINE'
                )
              )
            );
          }

          // Social Feed Component
          function SocialFeed({ user }) {
            const [posts, setPosts] = useState([
              {
                id: '1',
                user: { username: 'DJ_Naija', avatar: 'https://i.pravatar.cc/150?img=1' },
                content: '🔥 This new Burna Boy track is absolutely fire! Who else is vibing to this right now? #FreedomNaija',
                likes: 234,
                comments: 45,
                timestamp: '2 hours ago'
              },
              {
                id: '2',
                user: { username: 'VibesKing', avatar: 'https://i.pravatar.cc/150?img=2' },
                content: 'Freedom Naija Radio keeping me company all day! Best station for real Naija hits 🎵💯',
                likes: 189,
                comments: 28,
                timestamp: '4 hours ago'
              }
            ]);

            return React.createElement('div', { className: 'max-w-2xl mx-auto space-y-4' },
              ...posts.map(post =>
                React.createElement('div', { 
                  key: post.id,
                  className: 'bg-naija-gray border border-gray-700 rounded-lg p-6'
                },
                  React.createElement('div', { className: 'flex items-center space-x-3 mb-4' },
                    React.createElement('img', {
                      src: post.user.avatar,
                      alt: post.user.username,
                      className: 'w-12 h-12 rounded-full border-2 border-naija-gold'
                    }),
                    React.createElement('div', null,
                      React.createElement('h4', { className: 'font-semibold' }, post.user.username),
                      React.createElement('p', { className: 'text-xs text-gray-400' }, post.timestamp)
                    )
                  ),
                  React.createElement('p', { className: 'mb-4 text-gray-100' }, post.content),
                  React.createElement('div', { className: 'flex items-center space-x-6 text-gray-400' },
                    React.createElement('button', { className: 'flex items-center space-x-2 hover:text-naija-red transition' },
                      React.createElement('i', { className: 'far fa-heart' }),
                      React.createElement('span', null, post.likes)
                    ),
                    React.createElement('button', { className: 'flex items-center space-x-2 hover:text-naija-gold transition' },
                      React.createElement('i', { className: 'far fa-comment' }),
                      React.createElement('span', null, post.comments)
                    )
                  )
                )
              )
            );
          }

          // User Profile Component
          function UserProfile({ user, onLogout }) {
            if (!user) {
              return React.createElement('div', { className: 'text-center py-12' },
                React.createElement('i', { className: 'fas fa-user-slash text-6xl text-gray-600 mb-4' }),
                React.createElement('p', { className: 'text-gray-400' }, 'Please sign in to view your profile')
              );
            }

            return React.createElement('div', { className: 'max-w-2xl mx-auto' },
              React.createElement('div', { className: 'bg-naija-gray border border-gray-700 rounded-lg p-6' },
                React.createElement('div', { className: 'flex flex-col items-center space-y-4' },
                  React.createElement('img', {
                    src: user.avatar,
                    alt: user.username,
                    className: 'w-24 h-24 rounded-full border-4 border-naija-gold'
                  }),
                  React.createElement('h2', { className: 'text-2xl font-bold' }, user.username),
                  React.createElement('p', { className: 'text-gray-400' }, user.email),
                  React.createElement('button', {
                    onClick: onLogout,
                    className: 'px-6 py-2 bg-gray-600 rounded-lg hover:bg-gray-700 transition'
                  }, 'Logout')
                )
              )
            );
          }

          // Auth Modal Component
          function AuthModal({ onClose, onLogin }) {
            const [email, setEmail] = useState('');
            const [password, setPassword] = useState('');

            const handleSubmit = (e) => {
              e.preventDefault();
              const mockUser = {
                id: Date.now().toString(),
                username: email.split('@')[0],
                email: email,
                avatar: 'https://i.pravatar.cc/150?img=' + Math.floor(Math.random() * 70),
                role: 'listener'
              };
              onLogin(mockUser);
            };

            return React.createElement('div', { 
              className: 'fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4',
              onClick: onClose
            },
              React.createElement('div', { 
                className: 'bg-naija-gray border border-gray-700 rounded-2xl p-8 max-w-md w-full',
                onClick: (e) => e.stopPropagation()
              },
                React.createElement('h2', { className: 'text-3xl font-bold mb-6 text-center' }, 'Welcome Back'),
                React.createElement('form', { onSubmit: handleSubmit, className: 'space-y-4' },
                  React.createElement('input', {
                    type: 'email',
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    placeholder: 'Email',
                    className: 'w-full bg-naija-black border border-gray-600 rounded-lg px-4 py-3 text-white',
                    required: true
                  }),
                  React.createElement('input', {
                    type: 'password',
                    value: password,
                    onChange: (e) => setPassword(e.target.value),
                    placeholder: 'Password',
                    className: 'w-full bg-naija-black border border-gray-600 rounded-lg px-4 py-3 text-white',
                    required: true
                  }),
                  React.createElement('button', {
                    type: 'submit',
                    className: 'w-full bg-gradient-to-r from-naija-red to-naija-gold py-3 rounded-lg font-semibold hover:scale-105 transition'
                  }, 'Sign In')
                )
              )
            );
          }

          // Navigation Component
          function Navigation({ currentView, setCurrentView, user }) {
            const navItems = [
              { id: 'radio', icon: 'fa-broadcast-tower', label: 'Radio' },
              { id: 'feed', icon: 'fa-home', label: 'Feed' },
              { id: 'profile', icon: 'fa-user', label: 'Profile' },
            ];

            return React.createElement('nav', { 
              className: 'fixed bottom-0 left-0 right-0 bg-naija-gray border-t border-gray-700 z-50' 
            },
              React.createElement('div', { className: 'max-w-7xl mx-auto px-4' },
                React.createElement('div', { className: 'flex justify-around py-2' },
                  ...navItems.map(item =>
                    React.createElement('button', {
                      key: item.id,
                      onClick: () => setCurrentView(item.id),
                      className: 'flex flex-col items-center space-y-1 py-2 px-4 rounded-lg transition ' +
                        (currentView === item.id ? 'text-naija-gold bg-naija-gold/10' : 'text-gray-400 hover:text-white')
                    },
                      React.createElement('i', { className: 'fas ' + item.icon + ' text-xl' }),
                      React.createElement('span', { className: 'text-xs' }, item.label)
                    )
                  )
                )
              )
            );
          }

          // Render the app
          const root = createRoot(document.getElementById('root'));
          root.render(React.createElement(App));
        </script>
    </body>
    </html>
  `)
})

export default app
