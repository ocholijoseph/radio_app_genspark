# 🚀 Deployment Checklist for Freedom Naija Radio

## ✅ Pre-Deployment Checklist

### 1. Code Quality
- [x] All features implemented and tested locally
- [x] Git repository initialized with proper .gitignore
- [x] All changes committed with meaningful messages
- [x] README.md is comprehensive and up-to-date
- [ ] Code reviewed for security issues
- [ ] No sensitive data in code (API keys, passwords)

### 2. Configuration Files
- [x] `wrangler.jsonc` configured correctly
- [x] `package.json` has correct project name and scripts
- [x] `ecosystem.config.cjs` for PM2 is set up
- [x] `.gitignore` includes sensitive files
- [ ] `.dev.vars` created for local development (if using Supabase)

### 3. Testing
- [x] Application runs locally without errors
- [x] All API endpoints tested and working
- [x] Radio player streams audio successfully
- [x] UI is responsive on mobile and desktop
- [ ] Cross-browser testing completed
- [ ] Performance testing done

## 🌐 Cloudflare Pages Deployment

### Step 1: Prepare for Deployment

```bash
# 1. Build the application
cd /home/user/webapp
npm run build

# 2. Test the build locally
npx wrangler pages dev dist --port 3000

# 3. Verify all files are in dist/
ls -la dist/
```

### Step 2: Set Up Cloudflare API

```bash
# Call setup_cloudflare_api_key tool first
# Then verify authentication:
npx wrangler whoami
```

### Step 3: Create Cloudflare Pages Project

```bash
# Create the project (use 'main' as production branch)
npx wrangler pages project create freedom-naija-radio \
  --production-branch main \
  --compatibility-date 2025-10-22
```

### Step 4: Deploy to Cloudflare Pages

```bash
# Initial deployment
npx wrangler pages deploy dist --project-name freedom-naija-radio

# You'll receive URLs like:
# - Production: https://random-id.freedom-naija-radio.pages.dev
# - Branch: https://main.freedom-naija-radio.pages.dev
```

### Step 5: Configure Environment Variables (if using Supabase)

```bash
# Set production secrets
npx wrangler pages secret put SUPABASE_URL --project-name freedom-naija-radio
npx wrangler pages secret put SUPABASE_ANON_KEY --project-name freedom-naija-radio

# List all secrets
npx wrangler pages secret list --project-name freedom-naija-radio
```

### Step 6: Custom Domain (Optional)

```bash
# Add custom domain
npx wrangler pages domain add yourdomain.com --project-name freedom-naija-radio

# Verify domain
npx wrangler pages domain list --project-name freedom-naija-radio
```

## 🔍 Post-Deployment Verification

### 1. Test Live URLs

```bash
# Test production URL
curl https://freedom-naija-radio.pages.dev
curl https://freedom-naija-radio.pages.dev/api/health
curl https://freedom-naija-radio.pages.dev/api/radio/stream
curl https://freedom-naija-radio.pages.dev/api/radio/now-playing
```

### 2. Browser Testing

- [ ] Open production URL in browser
- [ ] Test radio player functionality
- [ ] Test sign-in/sign-up flow
- [ ] Test social feed
- [ ] Test navigation
- [ ] Test on mobile device
- [ ] Test PWA installation
- [ ] Check console for errors
- [ ] Verify static assets load correctly

### 3. Performance Check

- [ ] Run Lighthouse audit
- [ ] Check page load time
- [ ] Verify assets are cached
- [ ] Test audio streaming performance
- [ ] Check API response times

### 4. Security Check

- [ ] HTTPS is enabled
- [ ] CORS configured correctly
- [ ] Environment variables are secure
- [ ] No sensitive data exposed in HTML
- [ ] CSP headers configured (if needed)

## 📱 Progressive Web App (PWA)

### Verify PWA Features

- [ ] Manifest file is accessible
- [ ] Icons are loading correctly
- [ ] App is installable on mobile
- [ ] Theme color is correct
- [ ] Splash screen works
- [ ] Offline functionality (if implemented)

## 🔧 Troubleshooting

### Common Issues

**Issue: Build fails**
```bash
# Solution: Clean and rebuild
rm -rf dist/ node_modules/
npm install
npm run build
```

**Issue: Authentication fails**
```bash
# Solution: Re-authenticate with Cloudflare
npx wrangler login
npx wrangler whoami
```

**Issue: Static files not found**
```bash
# Solution: Check dist directory structure
ls -la dist/
ls -la dist/static/

# Ensure files are in correct location
```

**Issue: API endpoints return 404**
```bash
# Solution: Check _routes.json
cat dist/_routes.json

# Should include API routes
```

**Issue: CORS errors**
```bash
# Solution: Verify CORS middleware in src/index.tsx
# Ensure cors() is applied to /api/* routes
```

## 📊 Monitoring

### Set Up Monitoring

1. **Cloudflare Analytics**
   - Go to Cloudflare dashboard
   - View Pages analytics
   - Monitor traffic and performance

2. **Error Tracking**
   - Check Cloudflare logs
   - Set up error notifications
   - Monitor API error rates

3. **Uptime Monitoring**
   - Use UptimeRobot or similar
   - Monitor main URL and API endpoints
   - Set up alerts for downtime

## 🔄 Update Deployment

### Deploy Updates

```bash
# 1. Make changes to code
# 2. Commit changes
git add .
git commit -m "Update: description of changes"

# 3. Build
npm run build

# 4. Deploy
npx wrangler pages deploy dist --project-name freedom-naija-radio

# Or use the script
npm run deploy:prod
```

### Rollback (if needed)

```bash
# List deployments
npx wrangler pages deployments list --project-name freedom-naija-radio

# Promote a specific deployment
npx wrangler pages deployment promote <deployment-id> --project-name freedom-naija-radio
```

## 🎯 Next Phase: Supabase Integration

After successful deployment, follow `SUPABASE_INTEGRATION.md` to:

1. Set up Supabase project
2. Create database schema
3. Configure authentication
4. Set up storage buckets
5. Update API routes
6. Test real-time features
7. Re-deploy with Supabase integration

## 📞 Support Resources

- **Cloudflare Docs**: https://developers.cloudflare.com/pages/
- **Wrangler CLI**: https://developers.cloudflare.com/workers/wrangler/
- **Hono Documentation**: https://hono.dev/
- **Community Discord**: (Add your Discord link)

## ✅ Final Checklist

- [ ] Application deployed successfully
- [ ] All URLs tested and working
- [ ] Environment variables configured
- [ ] Custom domain set up (if applicable)
- [ ] Monitoring enabled
- [ ] Documentation updated
- [ ] Team notified of deployment
- [ ] Backup of previous version (if applicable)

---

**Remember**: Test thoroughly before deploying to production!

**Production URL**: https://freedom-naija-radio.pages.dev
**Development URL**: https://3000-iz4dt3b9byehadjlfxz55-18e660f9.sandbox.novita.ai
