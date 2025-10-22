import React, { useState } from 'react'

export default function AdminPanel() {
  const [streamUrl, setStreamUrl] = useState('http://69.197.134.188:8000/live')
  const [loading, setLoading] = useState(false)

  const stats = [
    { label: 'Active Listeners', value: '1,234', icon: 'fa-users', color: 'text-naija-gold' },
    { label: 'Total Users', value: '12,456', icon: 'fa-user-friends', color: 'text-naija-green' },
    { label: 'Posts Today', value: '345', icon: 'fa-comment', color: 'text-naija-red' },
    { label: 'Stream Uptime', value: '99.9%', icon: 'fa-broadcast-tower', color: 'text-blue-400' },
  ]

  const recentUsers = [
    { id: '1', username: 'NewUser123', email: 'new@example.com', joined: '2h ago' },
    { id: '2', username: 'MusicLover', email: 'music@example.com', joined: '5h ago' },
    { id: '3', username: 'VibesOnly', email: 'vibes@example.com', joined: '1d ago' },
  ]

  const handleUpdateStream = async () => {
    setLoading(true)
    // TODO: Implement API call to update stream URL
    setTimeout(() => {
      setLoading(false)
      alert('Stream URL updated successfully!')
    }, 1000)
  }

  return (
    <div className="max-w-6xl mx-auto pb-20 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">Manage your Freedom Naija Radio platform</p>
        </div>
        <button className="px-4 py-2 bg-naija-gold text-naija-black rounded-lg font-semibold hover:scale-105 transition">
          <i className="fas fa-download mr-2"></i>
          Export Data
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-naija-gray border border-gray-700 rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <i className={`fas ${stat.icon} text-2xl ${stat.color}`}></i>
              <span className="text-xs text-gray-400">Live</span>
            </div>
            <div className="text-3xl font-bold mb-1">{stat.value}</div>
            <div className="text-sm text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Stream Configuration */}
      <div className="bg-naija-gray border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 flex items-center">
          <i className="fas fa-broadcast-tower mr-3 text-naija-gold"></i>
          Stream Configuration
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Icecast Stream URL</label>
            <input
              type="text"
              value={streamUrl}
              onChange={(e) => setStreamUrl(e.target.value)}
              className="w-full bg-naija-black border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-naija-gold"
              placeholder="http://your-server:port/mount"
            />
          </div>
          <button
            onClick={handleUpdateStream}
            disabled={loading}
            className="px-6 py-3 bg-gradient-to-r from-naija-red to-naija-gold rounded-lg font-semibold hover:scale-105 transition disabled:opacity-50"
          >
            {loading ? (
              <>
                <i className="fas fa-spinner fa-spin mr-2"></i>
                Updating...
              </>
            ) : (
              <>
                <i className="fas fa-save mr-2"></i>
                Update Stream URL
              </>
            )}
          </button>
        </div>
      </div>

      {/* Recent Users */}
      <div className="bg-naija-gray border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 flex items-center">
          <i className="fas fa-user-plus mr-3 text-naija-green"></i>
          Recent Signups
        </h2>
        <div className="space-y-3">
          {recentUsers.map((user) => (
            <div key={user.id} className="flex items-center justify-between p-4 bg-naija-black rounded-lg">
              <div>
                <div className="font-semibold">{user.username}</div>
                <div className="text-sm text-gray-400">{user.email}</div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-400">{user.joined}</span>
                <button className="text-naija-gold hover:text-naija-red transition">
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content Moderation */}
      <div className="bg-naija-gray border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4 flex items-center">
          <i className="fas fa-shield-alt mr-3 text-naija-red"></i>
          Content Moderation
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 bg-naija-black rounded-lg hover:bg-naija-black/70 transition text-left">
            <div className="text-2xl font-bold text-yellow-400">12</div>
            <div className="text-sm text-gray-400">Pending Reports</div>
          </button>
          <button className="p-4 bg-naija-black rounded-lg hover:bg-naija-black/70 transition text-left">
            <div className="text-2xl font-bold text-naija-red">5</div>
            <div className="text-sm text-gray-400">Flagged Posts</div>
          </button>
          <button className="p-4 bg-naija-black rounded-lg hover:bg-naija-black/70 transition text-left">
            <div className="text-2xl font-bold text-naija-green">156</div>
            <div className="text-sm text-gray-400">Approved Today</div>
          </button>
        </div>
      </div>
    </div>
  )
}
