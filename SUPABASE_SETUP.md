# BE SEEN.PH - Supabase Setup Guide

## Phase 1: Database Foundation Complete ✓

This guide walks through setting up the Supabase project for BE SEEN.PH.

---

## 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Fill in:
   - **Name**: `be-seen-ph`
   - **Database Password**: (generate a strong password)
   - **Region**: Singapore (closest to Philippines)
   - **Pricing Plan**: Free tier (or Pro for production)
4. Wait for project provisioning (2-3 minutes)

---

## 2. Run Migrations

### Option A: SQL Editor (Recommended for First Time)

1. Go to SQL Editor in Supabase Dashboard
2. Run files in order:
   ```
   000_extensions.sql
   001_initial_schema.sql
   ```

### Option B: Supabase CLI

```bash
# Install Supabase CLI if not already
npm install -g supabase

# Login
supabase login

# Link project
supabase link --project-ref YOUR_PROJECT_REF

# Push migrations
supabase db push
```

---

## 3. Seed Data (Optional)

Run `seed.sql` to populate sample businesses matching the mock data:

```sql
-- In SQL Editor
\i supabase/seed.sql
```

This creates:
- 7 sample businesses (Angeles City, Manila, Cebu City)
- 2 content articles
- 2 social feed posts
- 2 reviews

---

## 4. Configure Storage Buckets

Create these buckets in Supabase Storage:

### Public Buckets (public read)
1. **business-logos** - Business logo images
2. **business-photos** - Business gallery photos
3. **feed-images** - Social feed post images
4. **article-images** - Content article images

### Private Buckets (restricted)
5. **business-docs** - Claim verification documents
6. **voice-messages** - Voice-to-text audio files

### Upload Policies (per bucket)

For public buckets:
```sql
-- Allow authenticated uploads
CREATE POLICY "Allow authenticated uploads"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'business-logos');

-- Allow public read
CREATE POLICY "Allow public read"
ON storage.objects FOR SELECT
TO anon
USING (bucket_id = 'business-logos');
```

---

## 5. Environment Variables

Update `.env.local` with your project credentials:

```bash
# From Project Settings > API
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Optional: Database URL for migrations
DATABASE_URL=postgresql://postgres:[password]@db.your-project.supabase.co:5432/postgres
```

---

## 6. Auth Configuration

### Email Auth (Default)
Already enabled. Configure in Auth > Email Templates:

- **Confirm Signup**: Customize confirmation email
- **Magic Link**: Enable for passwordless login
- **Reset Password**: Customize reset email

### Social Auth (Optional)
Enable in Auth > Providers:
- Google (recommended)
- Facebook

### Redirect URLs
Add these to Auth > URL Configuration:
```
http://localhost:3000/auth/callback
https://your-production-domain.com/auth/callback
```

---

## 7. Cron Job Setup ("Use It or Lose It")

### Option A: pg_cron (if available)

In SQL Editor:
```sql
-- Schedule daily check for inactive businesses
SELECT cron.schedule(
    'deactivate-inactive-businesses',
    '0 0 * * *',  -- Daily at midnight
    'SELECT deactivate_inactive_businesses()'
);
```

### Option B: Vercel Cron

Create `vercel.json`:
```json
{
  "crons": [
    {
      "path": "/api/cron/deactivate-inactive",
      "schedule": "0 0 * * *"
    }
  ]
}
```

---

## 8. Test the Connection

Run the development server:
```bash
npm run dev
```

Visit http://localhost:3000 and verify:
- [ ] No console errors about Supabase
- [ ] Database queries work
- [ ] Auth flows function

---

## 9. Production Checklist

Before deploying to production:

- [ ] Upgrade to Pro plan (for production workloads)
- [ ] Enable Point-in-Time Recovery (PITR)
- [ ] Set up daily backups
- [ ] Configure monitoring alerts
- [ ] Review all RLS policies
- [ ] Test failover scenarios
- [ ] Set up connection pooling (PgBouncer)

---

## Database Schema Overview

| Table | Purpose |
|-------|---------|
| `profiles` | Extended user data (role, preferences) |
| `business_profiles` | Main business listings |
| `claim_requests` | Business ownership claims |
| `content_articles` | AI-generated blog content |
| `social_feed` | Business social posts |
| `reviews` | Customer reviews & ratings |
| `analytics_events` | Tracking data |
| `token_transactions` | Gamification token history |

---

## Support

- **Supabase Docs**: https://supabase.com/docs
- **PostgreSQL**: https://www.postgresql.org/docs/
- **Project Issues**: Check `kimi_final_context.md` for troubleshooting
