/**
 * BE SEEN.PH - Content Data Layer (MOCK VERSION)
 * Phase 3 & 4: Content Site + Directory Engine
 * 
 * Using mock data for UI development - no database required
 */

import { 
  MOCK_ARTICLES, 
  MOCK_LISTINGS, 
  getMockArticleBySlug, 
  getMockArticles, 
  getMockListings, 
  getMockListingBySlug,
  getMockCities,
  getMockCategoriesByCity,
} from './mock-data';
import type { Article, DirectoryListing, DirectoryReview, ArticleCategory, BusinessCategory } from '@/types/content';

// ============================================================================
// ARTICLE OPERATIONS (MOCK)
// ============================================================================

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return getMockArticleBySlug(slug);
}

export async function getArticles(options?: {
  category?: ArticleCategory;
  city?: string;
  limit?: number;
  page?: number;
  status?: string;
}): Promise<{ articles: Article[]; total: number }> {
  await new Promise(resolve => setTimeout(resolve, 100));
  
  let articles = [...MOCK_ARTICLES];
  
  if (options?.category) {
    articles = articles.filter(a => a.category === options.category);
  }
  
  if (options?.city) {
    articles = articles.filter(a => a.city === options.city);
  }
  
  if (options?.status) {
    articles = articles.filter(a => a.status === options.status);
  }
  
  return { articles, total: articles.length };
}

export async function getRelatedArticles(article: Article, limit: number = 4): Promise<Article[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return MOCK_ARTICLES
    .filter(a => a.category === article.category && a.id !== article.id)
    .slice(0, limit);
}

export async function createArticle(article: Partial<Article>): Promise<Article | null> {
  await new Promise(resolve => setTimeout(resolve, 500));
  const newArticle: Article = {
    ...article,
    id: Math.random().toString(36).substr(2, 9),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    view_count: 0,
    share_count: 0,
  } as Article;
  return newArticle;
}

export async function searchArticles(query: string, limit: number = 10): Promise<Article[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return MOCK_ARTICLES.filter(a => 
    a.title.toLowerCase().includes(query.toLowerCase()) ||
    a.content.toLowerCase().includes(query.toLowerCase())
  ).slice(0, limit);
}

// ============================================================================
// DIRECTORY LISTING OPERATIONS (MOCK)
// ============================================================================

export async function getListingBySlug(city: string, slug: string): Promise<DirectoryListing | null> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return getMockListingBySlug(slug);
}

export async function getListings(options?: {
  city?: string;
  category?: BusinessCategory;
  subcategory?: string;
  featured?: boolean;
  limit?: number;
  page?: number;
  sortBy?: 'relevance' | 'rating' | 'newest' | 'popular';
}): Promise<{ listings: DirectoryListing[]; total: number }> {
  await new Promise(resolve => setTimeout(resolve, 100));
  
  let listings = [...MOCK_LISTINGS];
  
  if (options?.city) {
    listings = listings.filter(l => l.city === options.city);
  }
  
  if (options?.category) {
    listings = listings.filter(l => l.category === options.category);
  }
  
  if (options?.featured) {
    listings = listings.filter(l => l.is_featured);
  }
  
  // Sort
  const sortBy = options?.sortBy || 'relevance';
  if (sortBy === 'rating') {
    listings.sort((a, b) => (b.average_rating || 0) - (a.average_rating || 0));
  } else if (sortBy === 'popular') {
    listings.sort((a, b) => (b.view_count || 0) - (a.view_count || 0));
  }
  
  return { listings, total: listings.length };
}

export async function getListingsByCity(city: string, limit?: number): Promise<DirectoryListing[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  const listings = MOCK_LISTINGS.filter(l => l.city === city);
  return limit ? listings.slice(0, limit) : listings;
}

export async function getCitiesWithListings(): Promise<string[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return getMockCities();
}

export async function getCategoriesByCity(city: string): Promise<{ category: string; count: number }[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return getMockCategoriesByCity(city);
}

export async function createListing(listing: Partial<DirectoryListing>): Promise<DirectoryListing | null> {
  await new Promise(resolve => setTimeout(resolve, 500));
  const newListing: DirectoryListing = {
    ...listing,
    id: Math.random().toString(36).substr(2, 9),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    view_count: 0,
    click_to_call_count: 0,
    click_to_map_count: 0,
    average_rating: 0,
    review_count: 0,
  } as DirectoryListing;
  return newListing;
}

export async function searchListings(query: string, city?: string, limit: number = 10): Promise<DirectoryListing[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  let listings = MOCK_LISTINGS.filter(l => 
    l.name.toLowerCase().includes(query.toLowerCase()) ||
    l.description.toLowerCase().includes(query.toLowerCase())
  );
  if (city) {
    listings = listings.filter(l => l.city === city);
  }
  return listings.slice(0, limit);
}

// ============================================================================
// REVIEW OPERATIONS (MOCK)
// ============================================================================

export async function getReviewsByListing(listingId: string): Promise<DirectoryReview[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  // Return mock reviews
  return [
    {
      id: '1',
      created_at: '2024-01-15T08:00:00Z',
      listing_id: listingId,
      reviewer_name: 'Maria S.',
      is_verified: true,
      rating: 5,
      content: 'Excellent service! Highly recommended.',
      helpful_count: 12,
      status: 'approved',
    },
    {
      id: '2',
      created_at: '2024-01-10T09:00:00Z',
      listing_id: listingId,
      reviewer_name: 'John D.',
      is_verified: true,
      rating: 4,
      content: 'Great experience overall. Will come back!',
      helpful_count: 8,
      status: 'approved',
    },
  ];
}

export async function createReview(review: Partial<DirectoryReview>): Promise<DirectoryReview | null> {
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    ...review,
    id: Math.random().toString(36).substr(2, 9),
    created_at: new Date().toISOString(),
    helpful_count: 0,
    status: 'pending',
  } as DirectoryReview;
}
