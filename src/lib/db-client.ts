/**
 * BE SEEN.PH - Database Client
 * Typed Supabase client with CRUD operations
 */

import { createClient } from '@supabase/supabase-js';
import type { 
  BusinessProfile, 
  Profile, 
  ClaimRequest, 
  ContentArticle, 
  SocialFeedPost, 
  Review,
  TokenTransaction,
  CreateBusinessInput,
  UpdateBusinessInput,
  CreateClaimInput,
  CreateArticleInput,
  CreateFeedPostInput,
  CreateReviewInput
} from './database.types';

// ============================================================================
// CLIENT INITIALIZATION
// ============================================================================

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

// Client for user operations (respects RLS)
export const supabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
  },
});

// Admin client for server operations (bypasses RLS)
export const supabaseAdmin = supabaseServiceKey 
  ? createClient(supabaseUrl, supabaseServiceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
  : null;

// ============================================================================
// BUSINESS PROFILES
// ============================================================================

export async function getBusinesses(options?: {
  city?: string;
  category?: string;
  status?: string;
  limit?: number;
  offset?: number;
  search?: string;
}): Promise<{ data: BusinessProfile[]; count: number | null; error: Error | null }> {
  let query = supabaseClient
    .from('business_profiles')
    .select('*', { count: 'exact' });

  if (options?.city) {
    query = query.eq('city', options.city);
  }
  if (options?.category) {
    query = query.eq('category', options.category);
  }
  if (options?.status) {
    query = query.eq('status', options.status);
  }
  if (options?.search) {
    query = query.or(`name.ilike.%${options.search}%,description.ilike.%${options.search}%`);
  }
  if (options?.limit) {
    query = query.limit(options.limit);
  }
  if (options?.offset) {
    query = query.range(options.offset, options.offset + (options.limit || 10) - 1);
  }

  const { data, count, error } = await query.order('created_at', { ascending: false });
  return { data: data as BusinessProfile[] || [], count, error };
}

export async function getBusinessBySlug(slug: string): Promise<{ data: BusinessProfile | null; error: Error | null }> {
  const { data, error } = await supabaseClient
    .from('business_profiles')
    .select('*')
    .eq('slug', slug)
    .single();
  
  return { data: data as BusinessProfile || null, error };
}

export async function getBusinessById(id: string): Promise<{ data: BusinessProfile | null; error: Error | null }> {
  const { data, error } = await supabaseClient
    .from('business_profiles')
    .select('*')
    .eq('id', id)
    .single();
  
  return { data: data as BusinessProfile || null, error };
}

export async function createBusiness(input: CreateBusinessInput): Promise<{ data: BusinessProfile | null; error: Error | null }> {
  // Auto-generate slug if not provided
  const slug = input.slug || input.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  
  const { data, error } = await supabaseClient
    .from('business_profiles')
    .insert([{ ...input, slug }])
    .select()
    .single();
  
  return { data: data as BusinessProfile || null, error };
}

export async function updateBusiness(id: string, input: UpdateBusinessInput): Promise<{ data: BusinessProfile | null; error: Error | null }> {
  const { data, error } = await supabaseClient
    .from('business_profiles')
    .update({ ...input, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  
  return { data: data as BusinessProfile || null, error };
}

export async function deleteBusiness(id: string): Promise<{ error: Error | null }> {
  const { error } = await supabaseClient
    .from('business_profiles')
    .delete()
    .eq('id', id);
  
  return { error };
}

// ============================================================================
// CLAIM REQUESTS
// ============================================================================

export async function getClaimRequests(options?: {
  business_id?: string;
  status?: string;
  claimed_by?: string;
}): Promise<{ data: ClaimRequest[]; error: Error | null }> {
  let query = supabaseClient.from('claim_requests').select('*');

  if (options?.business_id) {
    query = query.eq('business_id', options.business_id);
  }
  if (options?.status) {
    query = query.eq('status', options.status);
  }
  if (options?.claimed_by) {
    query = query.eq('claimed_by', options.claimed_by);
  }

  const { data, error } = await query.order('created_at', { ascending: false });
  return { data: data as ClaimRequest[] || [], error };
}

export async function createClaimRequest(input: CreateClaimInput): Promise<{ data: ClaimRequest | null; error: Error | null }> {
  const { data: { user } } = await supabaseClient.auth.getUser();
  
  if (!user) {
    return { data: null, error: new Error('Not authenticated') };
  }

  const { data, error } = await supabaseClient
    .from('claim_requests')
    .insert([{
      ...input,
      claimed_by: user.id,
      status: 'pending'
    }])
    .select()
    .single();
  
  return { data: data as ClaimRequest || null, error };
}

export async function approveClaimRequest(claimId: string, adminId: string): Promise<{ data: ClaimRequest | null; error: Error | null }> {
  // Use admin client if available
  const client = supabaseAdmin || supabaseClient;
  
  const { data, error } = await client
    .from('claim_requests')
    .update({
      status: 'approved',
      reviewed_by: adminId,
      reviewed_at: new Date().toISOString(),
      tokens_awarded: true,
      tokens_awarded_at: new Date().toISOString()
    })
    .eq('id', claimId)
    .select()
    .single();
  
  if (error || !data) {
    return { data: null, error };
  }

  // Update business profile
  await client
    .from('business_profiles')
    .update({
      claimed_by: data.claimed_by,
      claimed_at: new Date().toISOString(),
      verification_status: 'verified',
      status: 'active'
    })
    .eq('id', data.business_id);

  // Award 3 gold tokens
  await client
    .from('token_transactions')
    .insert([{
      business_id: data.business_id,
      amount: 3,
      transaction_type: 'claim_reward',
      description: 'Welcome bonus for claiming your business',
      balance_after: 3
    }]);

  return { data: data as ClaimRequest, error: null };
}

// ============================================================================
// CONTENT ARTICLES
// ============================================================================

export async function getArticles(options?: {
  business_id?: string;
  status?: string;
  limit?: number;
  city?: string;
}): Promise<{ data: ContentArticle[]; error: Error | null }> {
  let query = supabaseClient.from('content_articles').select('*');

  if (options?.business_id) {
    query = query.eq('business_id', options.business_id);
  }
  if (options?.status) {
    query = query.eq('status', options.status);
  }
  if (options?.city) {
    // Join with business_profiles to filter by city
    query = query.eq('business_profiles.city', options.city);
  }
  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data, error } = await query.order('published_at', { ascending: false });
  return { data: data as ContentArticle[] || [], error };
}

export async function getArticleBySlug(businessSlug: string, articleSlug: string): Promise<{ data: ContentArticle | null; error: Error | null }> {
  // First get business
  const { data: business } = await getBusinessBySlug(businessSlug);
  if (!business) {
    return { data: null, error: new Error('Business not found') };
  }

  const { data, error } = await supabaseClient
    .from('content_articles')
    .select('*')
    .eq('business_id', business.id)
    .eq('slug', articleSlug)
    .eq('status', 'published')
    .single();
  
  return { data: data as ContentArticle || null, error };
}

export async function createArticle(businessId: string, input: CreateArticleInput): Promise<{ data: ContentArticle | null; error: Error | null }> {
  const slug = input.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  
  const { data, error } = await supabaseClient
    .from('content_articles')
    .insert([{
      ...input,
      business_id: businessId,
      slug,
      ai_generated: false
    }])
    .select()
    .single();
  
  return { data: data as ContentArticle || null, error };
}

// ============================================================================
// SOCIAL FEED
// ============================================================================

export async function getFeedPosts(options?: {
  business_id?: string;
  limit?: number;
  offset?: number;
}): Promise<{ data: SocialFeedPost[]; error: Error | null }> {
  let query = supabaseClient
    .from('social_feed')
    .select('*');

  if (options?.business_id) {
    query = query.eq('business_id', options.business_id);
  }
  if (options?.limit) {
    query = query.limit(options.limit);
  }
  if (options?.offset) {
    query = query.range(options.offset, options.offset + (options.limit || 10) - 1);
  }

  const { data, error } = await query
    .order('is_pinned', { ascending: false })
    .order('created_at', { ascending: false });
  
  return { data: data as SocialFeedPost[] || [], error };
}

export async function createFeedPost(businessId: string, input: CreateFeedPostInput): Promise<{ data: SocialFeedPost | null; error: Error | null }> {
  const { data: { user } } = await supabaseClient.auth.getUser();
  
  if (!user) {
    return { data: null, error: new Error('Not authenticated') };
  }

  const { data, error } = await supabaseClient
    .from('social_feed')
    .insert([{
      ...input,
      business_id: businessId,
      author_id: user.id
    }])
    .select()
    .single();
  
  // Update business activity
  await supabaseClient.rpc('update_business_activity', { business_uuid: businessId });
  
  return { data: data as SocialFeedPost || null, error };
}

// ============================================================================
// REVIEWS
// ============================================================================

export async function getReviews(options?: {
  business_id?: string;
  author_id?: string;
  status?: string;
  limit?: number;
}): Promise<{ data: Review[]; error: Error | null }> {
  let query = supabaseClient.from('reviews').select('*');

  if (options?.business_id) {
    query = query.eq('business_id', options.business_id);
  }
  if (options?.author_id) {
    query = query.eq('author_id', options.author_id);
  }
  if (options?.status) {
    query = query.eq('status', options.status);
  }
  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data, error } = await query.order('created_at', { ascending: false });
  return { data: data as Review[] || [], error };
}

export async function createReview(input: CreateReviewInput): Promise<{ data: Review | null; error: Error | null }> {
  const { data: { user } } = await supabaseClient.auth.getUser();
  
  const { data, error } = await supabaseClient
    .from('reviews')
    .insert([{
      ...input,
      author_id: user?.id || null,
      status: 'pending'
    }])
    .select()
    .single();
  
  return { data: data as Review || null, error };
}

export async function respondToReview(reviewId: string, response: string): Promise<{ data: Review | null; error: Error | null }> {
  const { data: { user } } = await supabaseClient.auth.getUser();
  
  if (!user) {
    return { data: null, error: new Error('Not authenticated') };
  }

  const { data, error } = await supabaseClient
    .from('reviews')
    .update({
      response,
      responded_by: user.id,
      responded_at: new Date().toISOString()
    })
    .eq('id', reviewId)
    .select()
    .single();
  
  return { data: data as Review || null, error };
}

// ============================================================================
// ANALYTICS
// ============================================================================

export async function trackEvent(businessId: string | undefined, eventType: string, metadata?: Record<string, unknown>): Promise<void> {
  // Use admin client to bypass RLS for analytics
  const client = supabaseAdmin || supabaseClient;
  
  await client
    .from('analytics_events')
    .insert([{
      business_id: businessId,
      event_type: eventType,
      metadata: metadata || {}
    }]);
}

export async function getBusinessAnalytics(businessId: string, days: number = 30): Promise<{ data: any[]; error: Error | null }> {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const { data, error } = await supabaseClient
    .from('analytics_events')
    .select('*')
    .eq('business_id', businessId)
    .gte('created_at', startDate.toISOString());
  
  return { data: data || [], error };
}

// ============================================================================
// TOKENS
// ============================================================================

export async function getTokenTransactions(businessId: string): Promise<{ data: TokenTransaction[]; error: Error | null }> {
  const { data, error } = await supabaseClient
    .from('token_transactions')
    .select('*')
    .eq('business_id', businessId)
    .order('created_at', { ascending: false });
  
  return { data: data as TokenTransaction[] || [], error };
}

export async function spendTokens(businessId: string, amount: number, description: string, type: string): Promise<{ success: boolean; error: Error | null }> {
  // Get current balance
  const { data: business } = await getBusinessById(businessId);
  
  if (!business || business.gold_tokens < amount) {
    return { success: false, error: new Error('Insufficient tokens') };
  }

  const client = supabaseAdmin || supabaseClient;
  
  const { error } = await client
    .from('token_transactions')
    .insert([{
      business_id: businessId,
      amount: -amount,
      balance_after: business.gold_tokens - amount,
      transaction_type: type,
      description
    }]);
  
  return { success: !error, error };
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function formatBusinessHours(hours: Record<string, { open: string; close: string; closed?: boolean }>): string {
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const formatted: string[] = [];
  
  for (const day of days) {
    const h = hours[day];
    if (h?.closed) {
      formatted.push(`${day.charAt(0).toUpperCase() + day.slice(1)}: Closed`);
    } else if (h) {
      formatted.push(`${day.charAt(0).toUpperCase() + day.slice(1)}: ${h.open} - ${h.close}`);
    }
  }
  
  return formatted.join('\n');
}
