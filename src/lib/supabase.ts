/**
 * BE SEEN.PH - Supabase Client
 * Phase 2: The Delivery Engine ("Pinky")
 * 
 * Database client configuration and utilities
 * NOTE: Using mock data for UI development. Replace with real connection when ready.
 */

import { createClient } from '@supabase/supabase-js';
import type { 
  Client, 
  Post, 
  ContentCalendar, 
  MonthlyAnalytics,
  CronJobLog,
  PostStatus,
  SubscriptionTier 
} from '@/types/database';

// Environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Only create clients if environment variables are set
// Otherwise, export null (we'll use mock data)
let supabaseAdmin: any = null;
let supabaseClient: any = null;

if (supabaseUrl && supabaseServiceKey) {
  supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

if (supabaseUrl && supabaseAnonKey) {
  supabaseClient = createClient(supabaseUrl, supabaseAnonKey);
}

export { supabaseAdmin, supabaseClient };

// Re-export mock functions for UI development
// When ready to connect to real database, replace these imports
export {
  getClientById,
  getActiveClients,
  getClientsByTier,
  createClientRecord,
  updateClient,
  getPostById,
  getPostsByClient,
  getScheduledPostsForToday,
  getPostsPendingApproval,
  createPost,
  updatePost,
  markPostAsPublished,
  markPostAsFailed,
  logCronJobStart,
  logCronJobComplete,
  logCronJobError,
  getClientDashboardStats,
} from './supabase-mock';
