/**
 * BE SEEN.PH - Supabase Mock
 * UI Development - No database required
 */

import { 
  MOCK_CLIENTS, 
  MOCK_POSTS,
  getMockClientById,
  getMockActiveClients,
  getMockPostsByClient,
  getMockPendingPosts,
} from './mock-data';
import type { Client, Post, PostStatus, SubscriptionTier } from '@/types/database';

// Mock Supabase Admin Client
export const supabaseAdmin = {
  from: (table: string) => ({
    select: () => ({
      eq: () => ({
        single: async () => ({ data: null, error: null }),
        order: () => ({ data: [], error: null }),
      }),
      order: () => ({ data: [], error: null }),
    }),
    insert: () => ({
      select: () => ({
        single: async () => ({ data: null, error: null }),
      }),
    }),
    update: () => ({
      eq: () => ({
        select: () => ({
          single: async () => ({ data: null, error: null }),
        }),
      }),
    }),
  }),
};

// ============================================================================
// CLIENT CRUD OPERATIONS (MOCK)
// ============================================================================

export async function getClientById(id: string): Promise<Client | null> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return getMockClientById(id);
}

export async function getActiveClients(): Promise<Client[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return getMockActiveClients();
}

export async function getClientsByTier(tier: SubscriptionTier): Promise<Client[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return MOCK_CLIENTS.filter(c => c.subscription_tier === tier);
}

export async function createClientRecord(client: Partial<Client>): Promise<Client | null> {
  await new Promise(resolve => setTimeout(resolve, 500));
  const newClient: Client = {
    ...client,
    id: Math.random().toString(36).substr(2, 9),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  } as Client;
  return newClient;
}

export async function updateClient(id: string, updates: Partial<Client>): Promise<Client | null> {
  await new Promise(resolve => setTimeout(resolve, 300));
  const client = getMockClientById(id);
  if (!client) return null;
  return { ...client, ...updates, updated_at: new Date().toISOString() };
}

// ============================================================================
// POST CRUD OPERATIONS (MOCK)
// ============================================================================

export async function getPostById(id: string): Promise<Post | null> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return MOCK_POSTS.find(p => p.id === id) || null;
}

export async function getPostsByClient(clientId: string, options?: { status?: PostStatus }): Promise<Post[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  let posts = getMockPostsByClient(clientId);
  if (options?.status) {
    posts = posts.filter(p => p.status === options.status);
  }
  return posts;
}

export async function getScheduledPostsForToday(): Promise<Post[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return MOCK_POSTS.filter(p => p.status === 'scheduled');
}

export async function getPostsPendingApproval(): Promise<Post[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return getMockPendingPosts();
}

export async function createPost(post: Partial<Post>): Promise<Post | null> {
  await new Promise(resolve => setTimeout(resolve, 300));
  const newPost: Post = {
    ...post,
    id: Math.random().toString(36).substr(2, 9),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    retry_count: 0,
    requires_revision: false,
  } as Post;
  return newPost;
}

export async function updatePost(id: string, updates: Partial<Post>): Promise<Post | null> {
  await new Promise(resolve => setTimeout(resolve, 200));
  const post = MOCK_POSTS.find(p => p.id === id);
  if (!post) return null;
  return { ...post, ...updates, updated_at: new Date().toISOString() };
}

export async function markPostAsPublished(postId: string, facebookPostId: string, publishedUrl: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 200));
  console.log('Mock: Post marked as published', { postId, facebookPostId, publishedUrl });
}

export async function markPostAsFailed(postId: string, errorMessage: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 200));
  console.log('Mock: Post marked as failed', { postId, errorMessage });
}

// ============================================================================
// CRON JOB LOGGING (MOCK)
// ============================================================================

export async function logCronJobStart(jobType: string): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return Math.random().toString(36).substr(2, 9);
}

export async function logCronJobComplete(logId: string, results: any): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 100));
  console.log('Mock: Cron job completed', { logId, results });
}

export async function logCronJobError(logId: string, errorMessage: string): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 100));
  console.log('Mock: Cron job error', { logId, errorMessage });
}

// ============================================================================
// DASHBOARD STATS (MOCK)
// ============================================================================

export async function getClientDashboardStats(clientId: string) {
  await new Promise(resolve => setTimeout(resolve, 100));
  const posts = getMockPostsByClient(clientId);
  return {
    this_month: {
      posts_published: posts.filter(p => p.status === 'published').length,
      total_engagement: posts.reduce((sum, p) => sum + (p.likes_count || 0) + (p.comments_count || 0), 0),
      upcoming_posts: posts.filter(p => p.status === 'scheduled').length,
    },
    recent_posts: posts.filter(p => p.status === 'published').slice(0, 5),
    pending_approval: posts.filter(p => p.status === 'pending_approval'),
  };
}
