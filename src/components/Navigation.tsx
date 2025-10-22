import React from 'react'

interface NavigationProps {
  currentView: string
  setCurrentView: (view: string) => void
  user: any
}

export default function Navigation({ currentView, setCurrentView, user }: NavigationProps) {
  const navItems = [
    { id: 'feed', icon: 'fa-home', label: 'Feed' },
    { id: 'radio', icon: 'fa-broadcast-tower', label: 'Radio' },
    { id: 'messages', icon: 'fa-comments', label: 'Chat' },
    { id: 'profile', icon: 'fa-user', label: 'Profile' },
  ]

  if (user?.role === 'admin') {
    navItems.push({ id: 'admin', icon: 'fa-cog', label: 'Admin' })
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-naija-gray border-t border-gray-700 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-around py-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`flex flex-col items-center space-y-1 py-2 px-4 rounded-lg transition ${
                currentView === item.id
                  ? 'text-naija-gold bg-naija-gold/10'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <i className={`fas ${item.icon} text-xl`}></i>
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
