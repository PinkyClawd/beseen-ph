/**
 * BE SEEN.PH - Cron Job Engine (MOCK)
 * Phase 2: The Delivery Engine ("Pinky")
 * 
 * Mock implementation for UI development
 */

import { 
  getActiveClients, 
  createPost, 
  getScheduledPostsForToday,
  markPostAsPublished,
  markPostAsFailed,
  logCronJobStart,
  logCronJobComplete,
  logCronJobError,
} from './supabase-mock';
import { MOCK_POSTS } from './mock-data';
import type { Client, Post } from '@/types/database';

// ============================================================================
// CONTENT GENERATION CRON (MOCK)
// ============================================================================

export async function runContentGenerationCron(): Promise<{
  success: boolean;
  results: any[];
  totalPostsGenerated: number;
}> {
  const logId = await logCronJobStart('content_generation');
  
  try {
    console.log('[CRON MOCK] Starting content generation...');
    
    const clients = await getActiveClients();
    console.log(`[CRON MOCK] Found ${clients.length} active clients`);
    
    const results: any[] = [];
    let totalPostsGenerated = 0;
    
    for (const client of clients) {
      const clientResult = {
        clientId: client.id,
        clientName: client.business_name,
        postsGenerated: 2, // Mock
        errors: [],
      };
      
      results.push(clientResult);
      totalPostsGenerated += 2;
    }
    
    await logCronJobComplete(logId!, {
      clients_processed: clients.length,
      posts_generated: totalPostsGenerated,
      errors: [],
    });
    
    console.log(`[CRON MOCK] Content generation complete. Total posts: ${totalPostsGenerated}`);
    
    return {
      success: true,
      results,
      totalPostsGenerated,
    };
    
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error';
    await logCronJobError(logId!, errorMsg);
    
    return {
      success: false,
      results: [],
      totalPostsGenerated: 0,
    };
  }
}

// ============================================================================
// AUTO-POSTING CRON (MOCK)
// ============================================================================

export async function runAutoPostingCron(): Promise<{
  success: boolean;
  results: any[];
  totalPublished: number;
}> {
  const logId = await logCronJobStart('auto_posting');
  
  try {
    console.log('[CRON MOCK] Starting auto-posting...');
    
    const postsToPublish = MOCK_POSTS.filter(p => p.status === 'scheduled');
    console.log(`[CRON MOCK] Found ${postsToPublish.length} posts to publish`);
    
    const results: any[] = [];
    let totalPublished = 0;
    
    for (const post of postsToPublish) {
      const result = {
        postId: post.id,
        clientId: post.client_id,
        success: true,
        facebookPostId: 'mock_fb_' + post.id,
      };
      
      results.push(result);
      totalPublished++;
    }
    
    await logCronJobComplete(logId!, {
      clients_processed: new Set(results.map(r => r.clientId)).size,
      posts_published: totalPublished,
      errors: [],
    });
    
    console.log(`[CRON MOCK] Auto-posting complete. Published: ${totalPublished}`);
    
    return {
      success: true,
      results,
      totalPublished,
    };
    
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error';
    await logCronJobError(logId!, errorMsg);
    
    return {
      success: false,
      results: [],
      totalPublished: 0,
    };
  }
}

// ============================================================================
// MANUAL TRIGGER FUNCTIONS (MOCK)
// ============================================================================

export async function manuallyGenerateContent(
  client: Client,
  days: number = 3
): Promise<{ success: boolean; postsCreated: number; error?: string }> {
  try {
    return { success: true, postsCreated: days * 2 };
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error';
    return { success: false, postsCreated: 0, error: errorMsg };
  }
}

export async function manuallyPublishPost(
  client: Client,
  post: Post
): Promise<{ success: boolean; facebookPostId?: string; error?: string }> {
  try {
    return { success: true, facebookPostId: 'mock_fb_' + post.id };
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error';
    return { success: false, error: errorMsg };
  }
}
