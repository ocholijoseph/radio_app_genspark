import React, { useState, useEffect } from 'react'

interface Post {
  id: string
  user: {
    username: string
    avatar: string
  }
  content: string
  image?: string
  likes: number
  comments: number
  timestamp: string
  liked?: boolean
}

export default function SocialFeed({ user }: { user: any }) {
  const [posts, setPosts] = useState<Post[]>([])
  const [newPost, setNewPost] = useState('')
  const [showNewPost, setShowNewPost] = useState(false)

  // Mock data for demonstration
  useEffect(() => {
    const mockPosts: Post[] = [
      {
        id: '1',
        user: { username: 'DJ_Naija', avatar: 'https://i.pravatar.cc/150?img=1' },
        content: '🔥 This new Burna Boy track is absolutely fire! Who else is vibing to this right now? #FreedomNaija #AfroVibes',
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
      },
      {
        id: '3',
        user: { username: 'AfrobeatQueen', avatar: 'https://i.pravatar.cc/150?img=3' },
        content: 'Just discovered this platform and I\'m already hooked! Where my Naija people at? 🇳🇬',
        image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500',
        likes: 456,
        comments: 67,
        timestamp: '6 hours ago'
      }
    ]
    setPosts(mockPosts)
  }, [])

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ))
  }

  const handleNewPost = () => {
    if (!newPost.trim()) return
    
    const post: Post = {
      id: Date.now().toString(),
      user: {
        username: user?.username || 'Guest',
        avatar: user?.avatar || 'https://i.pravatar.cc/150?img=5'
      },
      content: newPost,
      likes: 0,
      comments: 0,
      timestamp: 'Just now'
    }
    
    setPosts([post, ...posts])
    setNewPost('')
    setShowNewPost(false)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* New Post Button */}
      {user && (
        <div className="bg-naija-gray border border-gray-700 rounded-lg p-4">
          {!showNewPost ? (
            <button
              onClick={() => setShowNewPost(true)}
              className="w-full text-left px-4 py-3 bg-naija-black/50 rounded-lg text-gray-400 hover:bg-naija-black/70 transition"
            >
              What's on your mind, {user.username}?
            </button>
          ) : (
            <div className="space-y-3">
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Share your thoughts..."
                className="w-full bg-naija-black/50 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:border-naija-gold"
                rows={4}
                autoFocus
              />
              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => setShowNewPost(false)}
                  className="px-4 py-2 bg-gray-600 rounded-lg hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleNewPost}
                  className="px-4 py-2 bg-gradient-to-r from-naija-red to-naija-gold rounded-lg font-semibold hover:scale-105 transition"
                >
                  Post
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Posts Feed */}
      {posts.map((post) => (
        <div key={post.id} className="bg-naija-gray border border-gray-700 rounded-lg p-6 hover:border-gray-600 transition">
          {/* Post Header */}
          <div className="flex items-center space-x-3 mb-4">
            <img
              src={post.user.avatar}
              alt={post.user.username}
              className="w-12 h-12 rounded-full border-2 border-naija-gold"
            />
            <div>
              <h4 className="font-semibold">{post.user.username}</h4>
              <p className="text-xs text-gray-400">{post.timestamp}</p>
            </div>
          </div>

          {/* Post Content */}
          <p className="mb-4 text-gray-100 leading-relaxed">{post.content}</p>

          {/* Post Image */}
          {post.image && (
            <img
              src={post.image}
              alt="Post content"
              className="w-full rounded-lg mb-4"
            />
          )}

          {/* Post Actions */}
          <div className="flex items-center space-x-6 text-gray-400">
            <button
              onClick={() => handleLike(post.id)}
              className={`flex items-center space-x-2 hover:text-naija-red transition ${
                post.liked ? 'text-naija-red' : ''
              }`}
            >
              <i className={`${post.liked ? 'fas' : 'far'} fa-heart`}></i>
              <span>{post.likes}</span>
            </button>
            
            <button className="flex items-center space-x-2 hover:text-naija-gold transition">
              <i className="far fa-comment"></i>
              <span>{post.comments}</span>
            </button>
            
            <button className="flex items-center space-x-2 hover:text-naija-green transition">
              <i className="fas fa-share"></i>
              <span>Share</span>
            </button>
          </div>
        </div>
      ))}

      {/* Load More */}
      <button className="w-full py-3 bg-naija-gray border border-gray-700 rounded-lg hover:bg-naija-black/50 transition">
        Load More Posts
      </button>
    </div>
  )
}
