/**
 * BE SEEN.PH - Google Gemini AI Client
 * Phase 4: AI Content Engine
 * Generates social media content, articles, and business descriptions
 */

import { GoogleGenerativeAI, type GenerativeModel } from '@google/generative-ai';
import type { BusinessProfile, ContentArticle, SocialFeedPost } from './database.types';

// Initialize Gemini
const apiKey = process.env.GEMINI_API_KEY || '';
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

// Model configuration
const MODEL_NAME = 'gemini-1.5-flash'; // Fast and cost-effective

interface GenerateContentOptions {
  temperature?: number;
  maxTokens?: number;
}

interface GeneratedPost {
  content: string;
  hashtags: string[];
  suggestedImagePrompt?: string;
}

interface GeneratedArticle {
  title: string;
  content: string;
  excerpt: string;
  keywords: string[];
  suggestedImages: string[];
}

// ============================================================================
// CONTENT GENERATION
// ============================================================================

/**
 * Generate social media posts for a business
 */
export async function generateSocialPosts(
  business: BusinessProfile,
  count: number = 5,
  options?: GenerateContentOptions
): Promise<GeneratedPost[]> {
  if (!genAI) {
    console.warn('Gemini not initialized, using mock generation');
    return generateMockPosts(business, count);
  }

  const model = genAI.getGenerativeModel({ 
    model: MODEL_NAME,
    generationConfig: {
      temperature: options?.temperature ?? 0.7,
      maxOutputTokens: options?.maxTokens ?? 1024,
    }
  });

  const prompt = `
Generate ${count} engaging Facebook posts for a Filipino business.

BUSINESS DETAILS:
- Name: ${business.name}
- Category: ${business.category}
- Description: ${business.description || 'N/A'}
- City: ${business.city}
- Voice Personality: ${business.voice_personality || 'friendly'}

REQUIREMENTS:
- Each post should be 50-150 words
- Include relevant Filipino cultural references where appropriate
- Add 3-5 relevant hashtags per post
- Match the business voice personality (${business.voice_personality || 'friendly'})
- Include a call-to-action when appropriate
- Format as JSON array: [{"content": "...", "hashtags": [...], "suggestedImagePrompt": "..."}]

Generate posts about:
1. A promotional offer or discount
2. A behind-the-scenes look
3. A customer testimonial style post
4. An educational/tips post related to the business
5. A community engagement question
`;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response.text();
    
    // Extract JSON from response
    const jsonMatch = response.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]) as GeneratedPost[];
    }
    
    throw new Error('Invalid response format');
  } catch (error) {
    console.error('Gemini generation error:', error);
    return generateMockPosts(business, count);
  }
}

/**
 * Generate a blog article for a business
 */
export async function generateArticle(
  business: BusinessProfile,
  topic?: string,
  options?: GenerateContentOptions
): Promise<GeneratedArticle> {
  if (!genAI) {
    return generateMockArticle(business, topic);
  }

  const model = genAI.getGenerativeModel({ 
    model: MODEL_NAME,
    generationConfig: {
      temperature: options?.temperature ?? 0.8,
      maxOutputTokens: options?.maxTokens ?? 2048,
    }
  });

  const articleTopic = topic || generateArticleTopic(business);

  const prompt = `
Write a blog article for a Filipino business website.

BUSINESS DETAILS:
- Name: ${business.name}
- Category: ${business.category}
- Description: ${business.description || 'N/A'}
- City: ${business.city}
- Services: ${business.services?.join(', ') || 'N/A'}

ARTICLE TOPIC: ${articleTopic}

REQUIREMENTS:
- Write 800-1200 words
- Use an engaging, conversational tone
- Include practical tips or insights
- Mention the business naturally within the content
- Include a compelling headline
- Write a 150-character meta description
- Suggest 3-5 keywords for SEO
- Format as JSON: {"title": "...", "content": "...", "excerpt": "...", "keywords": [...], "suggestedImages": [...]}

Content should be in Markdown format with proper headings (##).
`;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response.text();
    
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]) as GeneratedArticle;
    }
    
    throw new Error('Invalid response format');
  } catch (error) {
    console.error('Gemini article generation error:', error);
    return generateMockArticle(business, topic);
  }
}

/**
 * Generate business description enhancement
 */
export async function generateBusinessDescription(
  businessName: string,
  category: string,
  currentDescription?: string
): Promise<string> {
  if (!genAI) {
    return generateMockDescription(businessName, category);
  }

  const model = genAI.getGenerativeModel({ model: MODEL_NAME });

  const prompt = `
Write a compelling business description (150-200 words) for:

Business Name: ${businessName}
Category: ${category}
${currentDescription ? `Current Description (improve upon): ${currentDescription}` : ''}

Requirements:
- Highlight unique value proposition
- Include emotional appeal
- Mention location if relevant
- End with a call-to-action
- Professional yet approachable tone
`;

  try {
    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch (error) {
    console.error('Description generation error:', error);
    return generateMockDescription(businessName, category);
  }
}

/**
 * Generate voice-to-text post transcription
 */
export async function transcribeVoiceNote(
  audioBase64: string,
  mimeType: string = 'audio/webm'
): Promise<{ transcript: string; duration: number }> {
  if (!genAI) {
    // Mock transcription
    return {
      transcript: "This is a mock transcription of your voice note. In production, Gemini would process the actual audio file.",
      duration: 15
    };
  }

  const model = genAI.getGenerativeModel({ model: MODEL_NAME });

  try {
    const result = await model.generateContent([
      {
        inlineData: {
          mimeType,
          data: audioBase64
        }
      },
      { text: "Transcribe this audio to text. Also estimate the duration in seconds. Format as JSON: {\"transcript\": \"...\", \"duration\": number}" }
    ]);

    const response = result.response.text();
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    return { transcript: response, duration: 0 };
  } catch (error) {
    console.error('Transcription error:', error);
    return { transcript: '', duration: 0 };
  }
}

// ============================================================================
// MOCK GENERATORS (Fallback)
// ============================================================================

function generateMockPosts(business: BusinessProfile, count: number): GeneratedPost[] {
  const posts: GeneratedPost[] = [];
  const templates = [
    {
      content: `🔥 SPECIAL OFFER at ${business.name}! 🔥\n\nGet 20% off all ${business.services?.[0] || 'services'} this weekend only! Our team is ready to serve you with the same quality you love, at a price you'll love even more.\n\n📍 ${business.address}\n📞 ${business.phone || 'DM us to book!'}\n\nDon't miss out - offer ends Sunday!`,
      hashtags: ['#SpecialOffer', `#${business.city.replace(/\s/g, '')}`, '#SupportLocal'],
      suggestedImagePrompt: `Promotional banner for ${business.name} showing their services with vibrant Filipino-inspired colors`
    },
    {
      content: `✨ Behind the Scenes at ${business.name} ✨\n\nEver wondered what goes into making our ${business.services?.[0] || 'products'}? Here's a glimpse of our team hard at work, ensuring every detail is perfect for you.\n\nThis is the passion and dedication that goes into every ${business.category.toLowerCase()} experience we create.`,
      hashtags: ['#BehindTheScenes', '#TeamWork', '#Passion'],
      suggestedImagePrompt: `Team working at ${business.name}, candid behind-the-scenes photo`
    },
    {
      content: `💬 "Absolutely amazing experience! The team at ${business.name} went above and beyond. Highly recommend to everyone in ${business.city}!" - Maria, loyal customer\n\nThank you Maria! Reviews like yours keep us motivated to deliver excellence every day. 🙏`,
      hashtags: ['#CustomerLove', '#Testimonial', '#ThankYou'],
      suggestedImagePrompt: `Happy customer at ${business.name}, warm and inviting atmosphere`
    },
    {
      content: `💡 Did you know?\n\nHere are 3 tips to get the most out of your ${business.category.toLowerCase()} experience:\n\n1️⃣ Book in advance for weekends\n2️⃣ Follow us for exclusive deals\n3️⃣ Tag us in your photos for a chance to be featured!\n\nAny other tips you'd add? Comment below! 👇`,
      hashtags: ['#Tips', '#DidYouKnow', '#ProTips'],
      suggestedImagePrompt: `Informative infographic style image for ${business.category}`
    },
    {
      content: `🎉 Weekend Plans? 🎉\n\nLooking for something to do in ${business.city} this weekend? Come visit ${business.name}!\n\n${business.description?.substring(0, 100) || 'We have everything you need for a great time.'}...\n\nWho's coming by? Drop a 🙋 below!`,
      hashtags: [`#${business.city.replace(/\s/g, '')}`, '#WeekendPlans', '#VisitUs'],
      suggestedImagePrompt: `Welcoming entrance of ${business.name} with weekend vibe`
    }
  ];

  for (let i = 0; i < Math.min(count, templates.length); i++) {
    posts.push(templates[i]);
  }

  return posts;
}

function generateMockArticle(business: BusinessProfile, topic?: string): GeneratedArticle {
  const articleTopic = topic || generateArticleTopic(business);
  
  return {
    title: `The Ultimate Guide to ${articleTopic} in ${business.city}`,
    content: `# The Ultimate Guide to ${articleTopic} in ${business.city}

When it comes to ${business.category.toLowerCase()} in ${business.city}, locals know that ${business.name} stands out from the rest. But what exactly makes a great ${business.category.toLowerCase()} experience? Let's dive in.

## What Sets Us Apart

${business.description || `${business.name} has been serving the ${business.city} community with dedication and passion.`}

## Top Tips for Your Visit

1. **Plan Ahead**: Weekends can get busy, so we recommend booking in advance
2. **Ask Our Team**: Our knowledgeable staff are always happy to help
3. **Try Something New**: Don't be afraid to explore our full range of ${business.services?.join(', ') || 'services'}

## Why ${business.city} Loves Us

The secret to our success is simple - we genuinely care about every customer who walks through our doors. It's not just about ${business.category.toLowerCase()}; it's about creating memorable experiences.

## Visit Us Today

Ready to experience the difference? Visit ${business.name} at ${business.address} or give us a call at ${business.phone || 'our listed number'}.

We can't wait to welcome you!`,
    excerpt: `Discover why ${business.name} is ${business.city}'s favorite ${business.category.toLowerCase()}. Expert tips, insider knowledge, and what makes us special.`,
    keywords: [business.category.toLowerCase(), business.city.toLowerCase(), 'philippines', 'local business', business.name.toLowerCase()],
    suggestedImages: [
      `${business.name} storefront in ${business.city}`,
      `Team members at ${business.name}`,
      `Featured ${business.services?.[0] || 'service'} showcase`
    ]
  };
}

function generateMockDescription(businessName: string, category: string): string {
  return `${businessName} is ${category === 'Restaurants' ? 'a premier dining destination' : category === 'Services' ? 'a trusted service provider' : 'a leading local business'} in the heart of the community. We pride ourselves on delivering exceptional quality and unforgettable experiences to every customer. Whether you're a first-time visitor or a regular, our dedicated team is committed to exceeding your expectations. Visit us today and discover why we're the preferred choice for discerning customers.`;
}

function generateArticleTopic(business: BusinessProfile): string {
  const topics: Record<string, string[]> = {
    'Restaurants': ['Filipino Cuisine', 'Food Trends', 'Local Dining', 'Culinary Secrets'],
    'Services': ['Professional Excellence', 'Industry Standards', 'Customer Service', 'Expert Tips'],
    'Retail': ['Shopping Local', 'Product Selection', 'Quality Standards', 'Buying Guide'],
    'default': ['Local Business', 'Community Impact', 'Quality Service', 'Expert Advice']
  };

  const categoryTopics = topics[business.category] || topics.default;
  return categoryTopics[Math.floor(Math.random() * categoryTopics.length)];
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Check if Gemini is available
 */
export function isGeminiAvailable(): boolean {
  return !!genAI && !!apiKey;
}

/**
 * Get generation status
 */
export function getGenerationStatus(): { 
  available: boolean; 
  model: string; 
  apiKeyConfigured: boolean 
} {
  return {
    available: isGeminiAvailable(),
    model: MODEL_NAME,
    apiKeyConfigured: !!apiKey
  };
}
