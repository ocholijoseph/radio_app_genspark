import React, { useState } from 'react'

export default function UserProfile({ user, onLogout }: { user: any; onLogout: () => void }) {
  const [isEditing, setIsEditing] = useState(false)
  const [bio, setBio] = useState(user?.bio || '')

  if (!user) {
    return (
      <div className="text-center py-12">
        <i className="fas fa-user-slash text-6xl text-gray-600 mb-4"></i>
        <p className="text-gray-400">Please sign in to view your profile</p>
      </div>
    )
  }

  const stats = [
    { label: 'Posts', value: 42 },
    { label: 'Followers', value: 1234 },
    { label: 'Following', value: 567 },
  ]

  return (
    <div className="max-w-2xl mx-auto pb-20">
      {/* Profile Header */}
      <div className="bg-naija-gray border border-gray-700 rounded-lg p-6 mb-4">
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
          <img
            src={user.avatar}
            alt={user.username}
            className="w-24 h-24 rounded-full border-4 border-naija-gold"
          />
          
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold mb-2">{user.username}</h2>
            <p className="text-gray-400 mb-4">{user.email}</p>
            
            {!isEditing ? (
              <p className="text-gray-300 mb-4">{bio}</p>
            ) : (
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full bg-naija-black border border-gray-600 rounded-lg p-3 text-white mb-4"
                rows={3}
              />
            )}
            
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="px-4 py-2 bg-naija-gold text-naija-black rounded-lg font-semibold hover:scale-105 transition"
              >
                {isEditing ? 'Save Profile' : 'Edit Profile'}
              </button>
              <button
                onClick={onLogout}
                className="px-4 py-2 bg-gray-600 rounded-lg hover:bg-gray-700 transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-700">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-naija-gold">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity Section */}
      <div className="bg-naija-gray border border-gray-700 rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-sm">
            <i className="fas fa-heart text-naija-red"></i>
            <span className="text-gray-300">Liked <strong>5 posts</strong> today</span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <i className="fas fa-comment text-naija-gold"></i>
            <span className="text-gray-300">Commented on <strong>3 posts</strong> today</span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <i className="fas fa-broadcast-tower text-naija-green"></i>
            <span className="text-gray-300">Listened for <strong>2.5 hours</strong> today</span>
          </div>
        </div>
      </div>
    </div>
  )
}
