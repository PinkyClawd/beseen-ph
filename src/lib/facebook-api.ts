/**
 * BE SEEN.PH - Facebook Graph API Integration
 * Phase 2: The Delivery Engine ("Pinky")
 * 
 * Handles posting to Facebook Pages via Graph API
 */

import type { Client, Post } from '@/types/database';

const FACEBOOK_GRAPH_API_BASE = 'https://graph.facebook.com/v18.0';

// ============================================================================
// FACEBOOK API ERROR HANDLING
// ============================================================================

class FacebookAPIError extends Error {
  constructor(
    message: string,
    public code?: string,
    public statusCode?: number,
    public response?: any
  ) {
    super(message);
    this.name = 'FacebookAPIError';
  }
}

// ============================================================================
// PAGE MANAGEMENT
// ============================================================================

interface FacebookPage {
  id: string;
  name: string;
  access_token: string;
  category?: string;
  followers_count?: number;
  picture?: {
    data: {
      url: string;
    };
  };
}

/**
 * Get pages that the user manages
 */
export async function getUserPages(accessToken: string): Promise<FacebookPage[]> {
  try {
    const response = await fetch(
      `${FACEBOOK_GRAPH_API_BASE}/me/accounts?access_token=${accessToken}&fields=id,name,category,followers_count,picture`
    );

    if (!response.ok) {
      const error = await response.json();
      throw new FacebookAPIError(
        error.error?.message || 'Failed to fetch pages',
        error.error?.code,
        response.status,
        error
      );
    }

    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching Facebook pages:', error);
    throw error;
  }
}

/**
 * Exchange short-lived token for long-lived token
 */
export async function getLongLivedToken(
  shortLivedToken: string
): Promise<{ access_token: string; expires_in: number }> {
  const appId = process.env.FACEBOOK_APP_ID;
  const appSecret = process.env.FACEBOOK_APP_SECRET;

  if (!appId || !appSecret) {
    throw new Error('Facebook App credentials not configured');
  }

  try {
    const response = await fetch(
      `${FACEBOOK_GRAPH_API_BASE}/oauth/access_token?` +
      `grant_type=fb_exchange_token&` +
      `client_id=${appId}&` +
      `client_secret=${appSecret}&` +
      `fb_exchange_token=${shortLivedToken}`
    );

    if (!response.ok) {
      const error = await response.json();
      throw new FacebookAPIError(
        error.error?.message || 'Failed to exchange token',
        error.error?.code,
        response.status
      );
    }

    return await response.json();
  } catch (error) {
    console.error('Error exchanging Facebook token:', error);
    throw error;
  }
}

// ============================================================================
// POSTING
// ============================================================================

interface PublishPostResult {
  id: string;
  post_id: string;
}

/**
 * Publish a post to a Facebook Page
 */
export async function publishPostToPage(
  pageId: string,
  accessToken: string,
  content: {
    message: string;
    imageUrl?: string;
    link?: string;
    scheduledTime?: number; // Unix timestamp for scheduled posts
  }
): Promise<PublishPostResult> {
  try {
    let endpoint: string;
    let body: Record<string, string>;

    // Determine endpoint based on content type
    if (content.imageUrl) {
      // Photo post
      endpoint = `${FACEBOOK_GRAPH_API_BASE}/${pageId}/photos`;
      body = {
        url: content.imageUrl,
        caption: content.message,
        access_token: accessToken,
      };
    } else if (content.link) {
      // Link post
      endpoint = `${FACEBOOK_GRAPH_API_BASE}/${pageId}/feed`;
      body = {
        message: content.message,
        link: content.link,
        access_token: accessToken,
      };
    } else {
      // Text-only post
      endpoint = `${FACEBOOK_GRAPH_API_BASE}/${pageId}/feed`;
      body = {
        message: content.message,
        access_token: accessToken,
      };
    }

    // Add scheduled publish time if provided
    if (content.scheduledTime) {
      body.published = 'false';
      body.scheduled_publish_time = content.scheduledTime.toString();
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams(body),
    });

    if (!response.ok) {
      const error = await response.json();
      
      // Check for specific error codes
      if (error.error?.code === 190) {
        throw new FacebookAPIError(
          'Access token has expired or is invalid',
          'TOKEN_EXPIRED',
          response.status,
          error
        );
      }
      
      if (error.error?.code === 200) {
        throw new FacebookAPIError(
          'Permission denied. Please check Facebook page permissions.',
          'PERMISSION_DENIED',
          response.status,
          error
        );
      }

      throw new FacebookAPIError(
        error.error?.message || 'Failed to publish post',
        error.error?.code?.toString(),
        response.status,
        error
      );
    }

    const result = await response.json();
    
    return {
      id: result.id,
      post_id: result.post_id || result.id,
    };
  } catch (error) {
    console.error('Error publishing to Facebook:', error);
    throw error;
  }
}

/**
 * Publish a post immediately
 */
export async function publishPostNow(
  client: Client,
  post: Post
): Promise<{ facebookPostId: string; publishedUrl: string }> {
  if (!client.facebook_page_id || !client.facebook_access_token) {
    throw new Error('Facebook not connected for this client');
  }

  try {
    const result = await publishPostToPage(
      client.facebook_page_id,
      client.facebook_access_token,
      {
        message: post.content,
        imageUrl: post.image_url,
      }
    );

    const publishedUrl = `https://facebook.com/${result.post_id}`;

    return {
      facebookPostId: result.post_id,
      publishedUrl,
    };
  } catch (error) {
    if (error instanceof FacebookAPIError && error.code === 'TOKEN_EXPIRED') {
      // Mark token as needing refresh
      console.error('Facebook token expired for client:', client.id);
    }
    throw error;
  }
}

/**
 * Schedule a post for later
 */
export async function schedulePost(
  client: Client,
  post: Post,
  scheduledTime: Date
): Promise<{ facebookPostId: string }> {
  if (!client.facebook_page_id || !client.facebook_access_token) {
    throw new Error('Facebook not connected for this client');
  }

  // Facebook requires scheduling at least 10 minutes in the future
  const minScheduleTime = Date.now() + 11 * 60 * 1000;
  const scheduleTimestamp = Math.max(
    Math.floor(scheduledTime.getTime() / 1000),
    Math.floor(minScheduleTime / 1000)
  );

  try {
    const result = await publishPostToPage(
      client.facebook_page_id,
      client.facebook_access_token,
      {
        message: post.content,
        imageUrl: post.image_url,
        scheduledTime: scheduleTimestamp,
      }
    );

    return {
      facebookPostId: result.id,
    };
  } catch (error) {
    console.error('Error scheduling Facebook post:', error);
    throw error;
  }
}

// ============================================================================
// POST MANAGEMENT
// ============================================================================

/**
 * Delete a published post
 */
export async function deletePost(
  postId: string,
  accessToken: string
): Promise<boolean> {
  try {
    const response = await fetch(
      `${FACEBOOK_GRAPH_API_BASE}/${postId}?access_token=${accessToken}`,
      { method: 'DELETE' }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new FacebookAPIError(
        error.error?.message || 'Failed to delete post',
        error.error?.code?.toString(),
        response.status
      );
    }

    const result = await response.json();
    return result.success;
  } catch (error) {
    console.error('Error deleting Facebook post:', error);
    return false;
  }
}

/**
 * Get post insights/metrics
 */
export async function getPostInsights(
  postId: string,
  accessToken: string
): Promise<{
  likes: number;
  comments: number;
  shares: number;
  reach: number;
} | null> {
  try {
    const response = await fetch(
      `${FACEBOOK_GRAPH_API_BASE}/${postId}?` +
      `access_token=${accessToken}&` +
      `fields=likes.summary(true),comments.summary(true),shares,insights.metric(post_impressions)`
    );

    if (!response.ok) {
      const error = await response.json();
      throw new FacebookAPIError(
        error.error?.message || 'Failed to fetch insights',
        error.error?.code?.toString(),
        response.status
      );
    }

    const data = await response.json();

    return {
      likes: data.likes?.summary?.total_count || 0,
      comments: data.comments?.summary?.total_count || 0,
      shares: data.shares?.count || 0,
      reach: data.insights?.data?.[0]?.values?.[0]?.value || 0,
    };
  } catch (error) {
    console.error('Error fetching post insights:', error);
    return null;
  }
}

// ============================================================================
// PAGE INSIGHTS
// ============================================================================

interface PageInsights {
  followers: number;
  postsThisMonth: number;
  totalEngagement: number;
}

/**
 * Get page-level insights
 */
export async function getPageInsights(
  pageId: string,
  accessToken: string
): Promise<PageInsights | null> {
  try {
    const response = await fetch(
      `${FACEBOOK_GRAPH_API_BASE}/${pageId}?` +
      `access_token=${accessToken}&` +
      `fields=followers_count`
    );

    if (!response.ok) {
      const error = await response.json();
      throw new FacebookAPIError(
        error.error?.message || 'Failed to fetch page insights',
        error.error?.code?.toString(),
        response.status
      );
    }

    const data = await response.json();

    return {
      followers: data.followers_count || 0,
      postsThisMonth: 0, // Would need separate API call
      totalEngagement: 0, // Would need separate API call
    };
  } catch (error) {
    console.error('Error fetching page insights:', error);
    return null;
  }
}

// ============================================================================
// WEBHOOK HANDLING
// ============================================================================

/**
 * Verify webhook subscription
 */
export function verifyWebhook(
  mode: string,
  token: string,
  challenge: string,
  verifyToken: string
): string | null {
  if (mode === 'subscribe' && token === verifyToken) {
    return challenge;
  }
  return null;
}

/**
 * Parse webhook payload
 */
export function parseWebhookPayload(body: any): {
  object: string;
  entries: Array<{
    id: string;
    time: number;
    changes: Array<{
      field: string;
      value: any;
    }>;
  }>;
} | null {
  try {
    if (typeof body === 'string') {
      return JSON.parse(body);
    }
    return body;
  } catch (error) {
    console.error('Error parsing webhook payload:', error);
    return null;
  }
}

// ============================================================================
// CONNECTION TEST
// ============================================================================

/**
 * Test if Facebook connection is working
 */
export async function testConnection(
  pageId: string,
  accessToken: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(
      `${FACEBOOK_GRAPH_API_BASE}/${pageId}?access_token=${accessToken}&fields=id,name`
    );

    if (!response.ok) {
      const error = await response.json();
      
      if (error.error?.code === 190) {
        return { success: false, error: 'Token expired' };
      }
      
      return { success: false, error: error.error?.message || 'Unknown error' };
    }

    const data = await response.json();
    return { success: true };
  } catch (error) {
    return { success: false, error: 'Network error' };
  }
}
