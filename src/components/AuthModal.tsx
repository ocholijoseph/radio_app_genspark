import React, { useState } from 'react'

interface AuthModalProps {
  onClose: () => void
  onLogin: (user: any) => void
}

export default function AuthModal({ onClose, onLogin }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Mock login/signup - TODO: Integrate Supabase
    const mockUser = {
      id: Date.now().toString(),
      username: formData.username || formData.email.split('@')[0],
      email: formData.email,
      avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
      bio: 'Music lover 🎵',
      role: 'listener'
    }
    
    onLogin(mockUser)
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-naija-gray border border-gray-700 rounded-2xl p-8 max-w-md w-full relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <i className="fas fa-times text-xl"></i>
        </button>

        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold mb-2">
            {isLogin ? 'Welcome Back' : 'Join Us'}
          </h2>
          <p className="text-gray-400">
            {isLogin ? 'Sign in to continue' : 'Create your account'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium mb-2">Username</label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="w-full bg-naija-black border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-naija-gold"
                placeholder="johndoe"
                required={!isLogin}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-naija-black border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-naija-gold"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-naija-black border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-naija-gold"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-naija-red to-naija-gold py-3 rounded-lg font-semibold hover:scale-105 transition"
          >
            {isLogin ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-naija-gold hover:underline"
          >
            {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
          </button>
        </div>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-600"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-naija-gray text-gray-400">Or continue with</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center space-x-2 bg-naija-black border border-gray-600 rounded-lg py-3 hover:border-gray-500 transition">
              <i className="fab fa-google"></i>
              <span>Google</span>
            </button>
            <button className="flex items-center justify-center space-x-2 bg-naija-black border border-gray-600 rounded-lg py-3 hover:border-gray-500 transition">
              <i className="fab fa-apple"></i>
              <span>Apple</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
