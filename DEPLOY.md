# BE SEEN.PH - Deployment Guide

## 🚀 Deploy to Vercel (Recommended)

### Step 1: Push to GitHub
```bash
# Initialize git (if not already)
git init
git add .
git commit -m "Initial commit - Fullstack Build V1 Complete"
git branch -M main
git remote add origin https://github.com/yourusername/be-seen-ph.git
git push -u origin main
```

### Step 2: Deploy
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or use GitHub integration:
# 1. Go to https://vercel.com/new
# 2. Import your GitHub repo
# 3. Framework: Next.js
# 4. Deploy
```

### Step 3: Add Environment Variables
In Vercel Dashboard → Project Settings → Environment Variables:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

(Leave blank for mock data mode)

---

## 🔧 Pre-Deployment Checklist

- [ ] `npm run build` passes locally
- [ ] All TypeScript errors resolved
- [ ] Environment variables configured
- [ ] SEO meta tags reviewed
- [ ] Images optimized
- [ ] Analytics tracking added (optional)

---

## 📱 Post-Deployment

1. Test all pages
2. Verify auth flows
3. Check mobile responsiveness
4. Run Lighthouse audit
5. Submit sitemap to Google

---

## 🔄 Updating Production

```bash
# Make changes
git add .
git commit -m "Update description"
git push

# Vercel auto-deploys on push
```

---

## 🎯 Custom Domain

1. Buy domain (Cloudflare, Namecheap, etc.)
2. In Vercel: Project → Settings → Domains
3. Add domain and follow DNS instructions
4. Wait for SSL certificate (auto-generated)

---

**Your BE SEEN.PH app is ready for the world! 🌏**
