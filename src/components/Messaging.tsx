import React, { useState } from 'react'

export default function Messaging({ user }: { user: any }) {
  const [selectedChat, setSelectedChat] = useState<string | null>(null)
  const [message, setMessage] = useState('')

  const mockChats = [
    {
      id: '1',
      user: { username: 'DJ_Naija', avatar: 'https://i.pravatar.cc/150?img=1' },
      lastMessage: 'That new track is fire! 🔥',
      timestamp: '5m ago',
      unread: 2
    },
    {
      id: '2',
      user: { username: 'VibesKing', avatar: 'https://i.pravatar.cc/150?img=2' },
      lastMessage: 'When is the next live session?',
      timestamp: '1h ago',
      unread: 0
    },
    {
      id: '3',
      user: { username: 'AfrobeatQueen', avatar: 'https://i.pravatar.cc/150?img=3' },
      lastMessage: 'Thanks for the recommendation!',
      timestamp: '3h ago',
      unread: 1
    }
  ]

  const mockMessages = [
    { id: '1', from: 'them', text: 'Hey! Love your music taste!', time: '10:30 AM' },
    { id: '2', from: 'me', text: 'Thanks! Freedom Naija has the best selection', time: '10:32 AM' },
    { id: '3', from: 'them', text: 'That new track is fire! 🔥', time: '10:35 AM' },
  ]

  if (!user) {
    return (
      <div className="text-center py-12">
        <i className="fas fa-comment-slash text-6xl text-gray-600 mb-4"></i>
        <p className="text-gray-400">Please sign in to access messages</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="grid md:grid-cols-3 gap-4 h-[600px]">
        {/* Chat List */}
        <div className="md:col-span-1 bg-naija-gray border border-gray-700 rounded-lg overflow-hidden">
          <div className="p-4 border-b border-gray-700">
            <h3 className="font-bold text-lg">Messages</h3>
          </div>
          <div className="overflow-y-auto h-[calc(600px-64px)]">
            {mockChats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setSelectedChat(chat.id)}
                className={`w-full p-4 flex items-center space-x-3 hover:bg-naija-black/50 transition border-b border-gray-700 ${
                  selectedChat === chat.id ? 'bg-naija-black/50' : ''
                }`}
              >
                <div className="relative">
                  <img
                    src={chat.user.avatar}
                    alt={chat.user.username}
                    className="w-12 h-12 rounded-full"
                  />
                  {chat.unread > 0 && (
                    <span className="absolute -top-1 -right-1 bg-naija-red text-xs w-5 h-5 rounded-full flex items-center justify-center">
                      {chat.unread}
                    </span>
                  )}
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="font-semibold truncate">{chat.user.username}</div>
                  <div className="text-sm text-gray-400 truncate">{chat.lastMessage}</div>
                </div>
                <div className="text-xs text-gray-500">{chat.timestamp}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className="md:col-span-2 bg-naija-gray border border-gray-700 rounded-lg flex flex-col">
          {selectedChat ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-700 flex items-center space-x-3">
                <img
                  src="https://i.pravatar.cc/150?img=1"
                  alt="User"
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <div className="font-semibold">DJ_Naija</div>
                  <div className="text-xs text-gray-400">Online</div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {mockMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[70%] px-4 py-2 rounded-2xl ${
                        msg.from === 'me'
                          ? 'bg-gradient-to-r from-naija-red to-naija-gold text-white'
                          : 'bg-naija-black text-gray-100'
                      }`}
                    >
                      <p>{msg.text}</p>
                      <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-700">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 bg-naija-black border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-naija-gold"
                  />
                  <button className="px-6 py-2 bg-gradient-to-r from-naija-red to-naija-gold rounded-lg font-semibold hover:scale-105 transition">
                    Send
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400">
              <div className="text-center">
                <i className="fas fa-comments text-6xl mb-4"></i>
                <p>Select a chat to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
