import React, { useState, useEffect, useRef } from 'react'

interface RadioPlayerProps {
  compact?: boolean
  isPlaying: boolean
  setIsPlaying: (playing: boolean) => void
}

export default function RadioPlayer({ compact = false, isPlaying, setIsPlaying }: RadioPlayerProps) {
  const [volume, setVolume] = useState(0.7)
  const [nowPlaying, setNowPlaying] = useState('Loading...')
  const [listeners, setListeners] = useState(0)
  const [streamUrl, setStreamUrl] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Fetch stream URL on mount
  useEffect(() => {
    const fetchStreamUrl = async () => {
      try {
        const response = await fetch('/api/radio/stream')
        const data = await response.json()
        setStreamUrl(data.streamUrl)
      } catch (error) {
        console.error('Failed to fetch stream URL:', error)
        setStreamUrl('http://69.197.134.188:8000/live')
      }
    }
    fetchStreamUrl()
  }, [])

  // Initialize audio element
  useEffect(() => {
    if (!audioRef.current && streamUrl) {
      audioRef.current = new Audio(streamUrl)
      audioRef.current.volume = volume
      audioRef.current.crossOrigin = 'anonymous'
      
      audioRef.current.addEventListener('play', () => {
        setIsLoading(false)
        setIsPlaying(true)
      })
      
      audioRef.current.addEventListener('pause', () => {
        setIsPlaying(false)
      })
      
      audioRef.current.addEventListener('error', (e) => {
        console.error('Audio error:', e)
        setIsLoading(false)
        setIsPlaying(false)
      })
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ''
      }
    }
  }, [streamUrl])

  // Fetch now playing info
  useEffect(() => {
    const fetchNowPlaying = async () => {
      try {
        const response = await fetch('/api/radio/now-playing')
        const data = await response.json()
        setNowPlaying(data.title)
        setListeners(data.listeners)
      } catch (error) {
        setNowPlaying('Freedom Naija Radio - Live Stream')
      }
    }

    fetchNowPlaying()
    const interval = setInterval(fetchNowPlaying, 10000) // Update every 10s

    return () => clearInterval(interval)
  }, [])

  const togglePlay = async () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      setIsLoading(true)
      try {
        await audioRef.current.play()
        setIsPlaying(true)
      } catch (error) {
        console.error('Play error:', error)
        setIsLoading(false)
      }
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  if (compact) {
    return (
      <div className="flex items-center justify-between space-x-4">
        <div className="flex items-center space-x-3 flex-1">
          <button
            onClick={togglePlay}
            disabled={isLoading}
            className="w-10 h-10 rounded-full bg-gradient-to-r from-naija-red to-naija-gold flex items-center justify-center hover:scale-110 transition disabled:opacity-50"
          >
            {isLoading ? (
              <i className="fas fa-spinner fa-spin"></i>
            ) : isPlaying ? (
              <i className="fas fa-pause"></i>
            ) : (
              <i className="fas fa-play ml-1"></i>
            )}
          </button>
          
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold truncate">{nowPlaying}</div>
            <div className="text-xs text-gray-400">
              <i className="fas fa-users mr-1"></i>
              {listeners} listening
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <i className="fas fa-volume-up text-naija-gold"></i>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="w-20 accent-naija-gold"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-br from-naija-gray to-naija-black border border-gray-700 rounded-2xl p-8 max-w-md mx-auto">
      {/* Animated Waveform */}
      <div className="relative mb-8">
        <div className="flex justify-center items-end space-x-1 h-32">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`w-2 bg-gradient-to-t from-naija-red via-naija-gold to-naija-green rounded-full transition-all ${
                isPlaying ? 'animate-wave' : 'h-4'
              }`}
              style={{
                animationDelay: `${i * 0.1}s`,
                height: isPlaying ? `${Math.random() * 100 + 20}px` : '16px'
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* Now Playing */}
      <div className="text-center mb-6">
        <p className="text-sm text-gray-400 uppercase tracking-wider mb-2">Now Playing</p>
        <h3 className="text-xl font-bold text-naija-gold mb-2">{nowPlaying}</h3>
        <p className="text-sm text-gray-400">
          <i className="fas fa-users mr-2"></i>
          {listeners} listeners
        </p>
      </div>

      {/* Controls */}
      <div className="space-y-6">
        <div className="flex justify-center">
          <button
            onClick={togglePlay}
            disabled={isLoading}
            className="w-20 h-20 rounded-full bg-gradient-to-r from-naija-red to-naija-gold flex items-center justify-center hover:scale-110 transition shadow-lg shadow-naija-gold/50 disabled:opacity-50"
          >
            {isLoading ? (
              <i className="fas fa-spinner fa-spin text-3xl"></i>
            ) : isPlaying ? (
              <i className="fas fa-pause text-3xl"></i>
            ) : (
              <i className="fas fa-play text-3xl ml-2"></i>
            )}
          </button>
        </div>

        {/* Volume Control */}
        <div className="flex items-center space-x-3">
          <i className="fas fa-volume-down text-naija-gold"></i>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="flex-1 accent-naija-gold"
          />
          <i className="fas fa-volume-up text-naija-gold"></i>
        </div>
      </div>

      {/* Status */}
      <div className="mt-6 text-center">
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs ${
          isPlaying ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
        }`}>
          <span className={`w-2 h-2 rounded-full mr-2 ${
            isPlaying ? 'bg-green-400 animate-pulse' : 'bg-gray-400'
          }`}></span>
          {isPlaying ? 'LIVE' : 'OFFLINE'}
        </span>
      </div>
    </div>
  )
}
