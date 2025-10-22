import React, { useState, useEffect } from 'react'
import RadioPlayer from './RadioPlayer'
import SocialFeed from './SocialFeed'
import UserProfile from './UserProfile'
import AuthModal from './AuthModal'
import Navigation from './Navigation'
import Messaging from './Messaging'
import AdminPanel from './AdminPanel'

export default function App() {
  const [currentView, setCurrentView] = useState('feed')
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [user, setUser] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    // Check for existing session
    const checkAuth = async () => {
      // TODO: Implement Supabase auth check
      const storedUser = localStorage.getItem('user')
      if (storedUser) {
        setUser(JSON.parse(storedUser))
      }
    }
    checkAuth()
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
    setShowAuthModal(false)
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  const renderView = () => {
    switch (currentView) {
      case 'feed':
        return <SocialFeed user={user} />
      case 'radio':
        return (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <RadioPlayer 
              isPlaying={isPlaying} 
              setIsPlaying={setIsPlaying}
            />
          </div>
        )
      case 'messages':
        return <Messaging user={user} />
      case 'profile':
        return <UserProfile user={user} onLogout={handleLogout} />
      case 'admin':
        return user?.role === 'admin' ? <AdminPanel /> : <div className="text-center py-8">Access Denied</div>
      default:
        return <SocialFeed user={user} />
    }
  }

  return (
    <div className="min-h-screen bg-naija-black text-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-naija-red via-naija-gold to-naija-green p-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <i className="fas fa-broadcast-tower text-3xl"></i>
            <div>
              <h1 className="text-2xl font-bold">Freedom Naija Radio</h1>
              <p className="text-xs opacity-90">Stream. Connect. Vibe.</p>
            </div>
          </div>
          
          {user ? (
            <div className="flex items-center space-x-4">
              <img 
                src={user.avatar || 'https://via.placeholder.com/40'} 
                alt={user.username}
                className="w-10 h-10 rounded-full border-2 border-white"
              />
              <span className="hidden md:inline">{user.username}</span>
            </div>
          ) : (
            <button
              onClick={() => setShowAuthModal(true)}
              className="bg-white text-naija-black px-4 py-2 rounded-full font-bold hover:scale-105 transition"
            >
              Sign In
            </button>
          )}
        </div>
      </header>

      {/* Mini Player (Always Visible) */}
      <div className="bg-naija-gray border-b border-gray-700 sticky top-[72px] z-40">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <RadioPlayer 
            compact={true}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
          />
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-4">
        {renderView()}
      </main>

      {/* Bottom Navigation */}
      <Navigation 
        currentView={currentView}
        setCurrentView={setCurrentView}
        user={user}
      />

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
        />
      )}
    </div>
  )
}
