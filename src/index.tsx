import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'
import { renderToString } from 'react-dom/server'
import App from './components/App'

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
        <link rel="icon" type="image/png" href="/static/favicon.png">
        <meta name="apple-mobile-web-app-capable" content="yes">
        <meta name="apple-mobile-web-app-status-bar-style" content="black">
        <meta name="apple-mobile-web-app-title" content="Freedom Naija">
        
        <!-- Tailwind CSS -->
        <script src="https://cdn.tailwindcss.com"></script>
        
        <!-- Font Awesome Icons -->
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        
        <!-- Custom Styles -->
        <link href="/static/style.css" rel="stylesheet">
        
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
        
        <!-- React App -->
        <script type="module" src="/static/app.js"></script>
    </body>
    </html>
  `)
})

export default app
