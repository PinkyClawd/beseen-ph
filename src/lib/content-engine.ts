/**
 * BE SEEN.PH - Content Generation Engine
 * Phase 2: The Delivery Engine ("Pinky")
 * 
 * AI-powered content generation using OpenAI
 */

import OpenAI from 'openai';
import type { Client, Post, PostType } from '@/types/database';
import { SUBSCRIPTION_CONFIGS } from '@/types/database';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

// ============================================================================
// CONTENT GENERATION CONFIG
// ============================================================================

interface ContentStrategy {
  postTypes: PostType[];
  ratios: Record<PostType, number>;
}

// Content mix strategy by tier
const CONTENT_STRATEGIES: Record<string, ContentStrategy> = {
  starter: {
    postTypes: ['engagement', 'product', 'social_proof', 'educational'],
    ratios: {
      engagement: 0.25,
      product: 0.25,
      social_proof: 0.25,
      educational: 0.25,
      promotional: 0,
      behind_scenes: 0,
      holiday: 0,
      viral: 0,
    },
  },
  growth: {
    postTypes: ['engagement', 'product', 'social_proof', 'educational', 'promotional', 'behind_scenes'],
    ratios: {
      engagement: 0.20,
      product: 0.25,
      social_proof: 0.20,
      educational: 0.20,
      promotional: 0.10,
      behind_scenes: 0.05,
      holiday: 0,
      viral: 0,
    },
  },
  premium: {
    postTypes: ['engagement', 'product', 'social_proof', 'educational', 'promotional', 'behind_scenes', 'viral'],
    ratios: {
      engagement: 0.20,
      product: 0.20,
      social_proof: 0.15,
      educational: 0.20,
      promotional: 0.15,
      behind_scenes: 0.05,
      holiday: 0.03,
      viral: 0.02,
    },
  },
};

// ============================================================================
// SYSTEM PROMPTS
// ============================================================================

const BASE_SYSTEM_PROMPT = `You are an expert Filipino Social Media Manager named "Pinky".
You create engaging, authentic social media content for Filipino small businesses.

KEY RULES:
1. Write in NATURAL TAGLISH (mix of Tagalog and English) - this is crucial for authenticity
2. Use Filipino cultural references, humor, and expressions naturally
3. Keep it conversational and friendly - like talking to a friend
4. Include relevant emojis (2-4 per post)
5. Use "po" and "opo" for respectful tone when appropriate
6. Reference local contexts (Philippines weather, traffic, food, holidays)
7. Keep posts between 100-300 characters for better engagement
8. End with a call-to-action or question to drive engagement

CONTENT TONE GUIDELINES:
- Be warm, approachable, and genuine
- Use humor that's relatable to Filipinos
- Highlight "diskarte" (resourcefulness) and Filipino values
- Mention things like "meryenda", "kape", "trafik", "mainit" when relevant`;

const POST_TYPE_PROMPTS: Record<PostType, string> = {
  engagement: `Create an ENGAGEMENT post that sparks conversation.
- Ask a relatable question
- Use polls or "this or that" formats
- Share relatable observations about Filipino daily life
- Goal: Maximize comments and shares
- Examples: "Sino relate?", "Kayang-kaya nating Pinoy!", "Tag mo yung..."`,

  product: `Create a PRODUCT SHOWCASE post.
- Highlight the product/service benefits
- Use sensory descriptions (masarap, malambot, presko)
- Include price if relevant ("Sulit na sulit!")
- Create urgency: "Limited slots", "PM now"
- Focus on how it solves problems`,

  social_proof: `Create a SOCIAL PROOF/TESTIMONIAL post.
- Share customer success stories
- Use quotes from satisfied customers
- Include specific results/numbers if possible
- Build trust and credibility
- "Salamat sa tiwala!"`,

  educational: `Create an EDUCATIONAL/TIPS post.
- Share valuable knowledge related to the business niche
- "Did you know?" / "Alam niyo ba?" format
- 3-5 quick tips or 1 detailed insight
- Position the business as an expert
- Use: "Tips para sa..."`,

  promotional: `Create a PROMOTIONAL/SALE post.
- Highlight discounts or special offers
- Create urgency ("Hanggang bukas lang!", "Limited slots")
- Clear call-to-action
- Mention "Sulit", "Tipid", "Sale"
- Use festive, exciting tone`,

  behind_scenes: `Create a BEHIND-THE-SCENES post.
- Show the human side of the business
- Share preparation process or day-in-the-life
- "BTS sa aming..." 
- Build personal connection
- Raw, authentic feel`,

  holiday: `Create a SEASONAL/HOLIDAY post.
- Reference upcoming Filipino holidays or events
- Connect to the business naturally
- Festive, celebratory tone
- "Maligayang...", "Happy... sa lahat!"`,

  viral: `Create a VIRAL/TRENDING post.
- Use current memes, trends, or viral formats
- Jump on relevant trending topics
- Humor-first approach
- "Pawer!", "Push mo yan!"
- High shareability potential`,
};

// ============================================================================
// IMAGE GENERATION PROMPTS
// ============================================================================

function generateImagePrompt(client: Client, postType: PostType, content: string): string {
  const basePrompt = `Photorealistic, warm lighting, Philippines context, professional photography style,`;
  
  const businessContext = client.niche ? 
    `${client.niche} business setting, Filipino aesthetic, local ambiance` : 
    'Filipino small business setting';
  
  const postTypeModifiers: Record<PostType, string> = {
    engagement: 'lifestyle shot, relatable scene, warm colors',
    product: 'product photography, clean background, appetizing/appealing presentation',
    social_proof: 'happy customers, satisfied faces, authentic moment',
    educational: 'infographic style, clean layout, professional but approachable',
    promotional: 'eye-catching, vibrant colors, sale atmosphere',
    behind_scenes: 'candid shot, working environment, authentic feel',
    holiday: 'festive decorations, Filipino celebration, warm atmosphere',
    viral: 'trendy, meme-worthy, highly shareable visual',
  };

  return `${basePrompt} ${businessContext}, ${postTypeModifiers[postType]}, ${client.business_name} branding, high quality, 4K, professional`.slice(0, 500);
}

// ============================================================================
// CONTENT GENERATION FUNCTIONS
// ============================================================================

interface GeneratePostOptions {
  client: Client;
  postType: PostType;
  scheduledDate: string;
  index?: number;  // For multiple posts of same type
}

export async function generatePostContent(
  options: GeneratePostOptions
): Promise<{ content: string; imagePrompt: string } | null> {
  const { client, postType, scheduledDate, index = 0 } = options;
  
  try {
    // Determine language preference
    const languageInstruction = {
      taglish: 'Write in NATURAL TAGLISH (mix Tagalog and English as Filipinos actually speak)',
      english: 'Write in English (but keep it simple and accessible)',
      tagalog: 'Write in Tagalog (use simple, everyday Tagalog)',
    }[client.preferred_language || 'taglish'];

    // Determine brand voice
    const voiceModifiers: Record<string, string> = {
      professional: 'professional and polished tone',
      casual: 'casual, friendly, parang tropa lang',
      witty: 'witty and humorous, clever wordplay',
      friendly: 'warm and welcoming, like a trusted friend',
      luxury: 'sophisticated, elegant, premium feel',
    };
    const voiceInstruction = voiceModifiers[client.brand_voice || 'friendly'];

    // Build system prompt
    const systemPrompt = `${BASE_SYSTEM_PROMPT}

${POST_TYPE_PROMPTS[postType]}

${languageInstruction}
Tone: ${voiceInstruction}

BUSINESS CONTEXT:
- Business Name: ${client.business_name}
- Niche/Industry: ${client.niche || 'General'}
- Description: ${client.description || 'A Filipino small business'}
${client.special_offers ? `- Current Promos: ${client.special_offers}` : ''}
${client.target_audience ? `- Target Audience: ${client.target_audience}` : ''}

REMEMBER: Write like a real Filipino social media manager would write - authentic, relatable, and engaging!`;

    // Generate content
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { 
          role: 'user', 
          content: `Create a ${postType} post for ${client.business_name} scheduled for ${scheduledDate}. Make it authentic and engaging!` 
        },
      ],
      temperature: 0.8,
      max_tokens: 400,
    });

    const content = completion.choices[0]?.message?.content?.trim();
    
    if (!content) {
      throw new Error('No content generated');
    }

    // Generate image prompt
    const imagePrompt = generateImagePrompt(client, postType, content);

    return { content, imagePrompt };
  } catch (error) {
    console.error('Error generating post content:', error);
    return null;
  }
}

// ============================================================================
// BATCH CONTENT GENERATION
// ============================================================================

interface GenerateClientContentOptions {
  client: Client;
  startDate: string;      // YYYY-MM-DD
  daysToGenerate: number; // Number of days
}

interface GeneratedPost {
  client_id: string;
  content: string;
  type: PostType;
  scheduled_date: string;
  scheduled_time: string;
  scheduled_for: string;
  status: 'pending_approval' | 'scheduled';
  image_prompt?: string;
  ai_prompt: string;
  ai_model: string;
}

export async function generateClientContent(
  options: GenerateClientContentOptions
): Promise<GeneratedPost[]> {
  const { client, startDate, daysToGenerate } = options;
  
  const tier = client.subscription_tier;
  const config = SUBSCRIPTION_CONFIGS.find(c => c.tier === tier);
  
  if (!config) {
    throw new Error(`Invalid subscription tier: ${tier}`);
  }

  // Calculate how many posts to generate
  const postsPerDay = Math.ceil(config.posts_per_month / 30);
  const totalPosts = postsPerDay * daysToGenerate;
  
  const strategy = CONTENT_STRATEGIES[tier] || CONTENT_STRATEGIES.starter;
  const generatedPosts: GeneratedPost[] = [];

  // Generate posts for each day
  for (let day = 0; day < daysToGenerate; day++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + day);
    const dateStr = date.toISOString().split('T')[0];
    
    // Determine post types for this day
    const dayPostTypes: PostType[] = [];
    const availableTypes = strategy.postTypes;
    
    for (let i = 0; i < postsPerDay; i++) {
      // Cycle through available types
      const typeIndex = (day * postsPerDay + i) % availableTypes.length;
      dayPostTypes.push(availableTypes[typeIndex]);
    }

    // Generate each post
    for (let i = 0; i < dayPostTypes.length; i++) {
      const postType = dayPostTypes[i];
      
      // Calculate optimal posting time (varies by day)
      // Best times for PH: 6-8 AM, 12-1 PM, 6-9 PM
      const optimalHours = [7, 12, 18, 20];
      const hour = optimalHours[i % optimalHours.length];
      const timeStr = `${hour.toString().padStart(2, '0')}:00`;
      const scheduledFor = new Date(`${dateStr}T${timeStr}:00+08:00`).toISOString();

      const result = await generatePostContent({
        client,
        postType,
        scheduledDate: dateStr,
        index: i,
      });

      if (result) {
        generatedPosts.push({
          client_id: client.id,
          content: result.content,
          type: postType,
          scheduled_date: dateStr,
          scheduled_time: timeStr,
          scheduled_for: scheduledFor,
          status: 'pending_approval',  // Default to approval workflow
          image_prompt: result.imagePrompt,
          ai_prompt: `${postType} post for ${client.business_name}`,
          ai_model: 'gpt-4o',
        });
      }

      // Small delay to avoid rate limits
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }

  return generatedPosts;
}

// ============================================================================
// CONTENT APPROVAL WORKFLOW
// ============================================================================

export async function regeneratePostContent(
  client: Client,
  postType: PostType,
  feedback?: string
): Promise<{ content: string; imagePrompt: string } | null> {
  try {
    const languageInstruction = {
      taglish: 'Write in NATURAL TAGLISH',
      english: 'Write in English',
      tagalog: 'Write in Tagalog',
    }[client.preferred_language || 'taglish'];

    let systemPrompt = `${BASE_SYSTEM_PROMPT}

${POST_TYPE_PROMPTS[postType]}

${languageInstruction}

BUSINESS CONTEXT:
- Business Name: ${client.business_name}
- Niche: ${client.niche || 'General'}
- Description: ${client.description || 'A Filipino small business'}

IMPORTANT: Create a COMPLETELY DIFFERENT angle/approach from the previous version.`;

    if (feedback) {
      systemPrompt += `\n\nCLIENT FEEDBACK (incorporate this): ${feedback}`;
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { 
          role: 'user', 
          content: `Create a fresh ${postType} post for ${client.business_name}. Make it different from before!` 
        },
      ],
      temperature: 0.9,
      max_tokens: 400,
    });

    const content = completion.choices[0]?.message?.content?.trim();
    
    if (!content) {
      throw new Error('No content regenerated');
    }

    const imagePrompt = generateImagePrompt(client, postType, content);

    return { content, imagePrompt };
  } catch (error) {
    console.error('Error regenerating post content:', error);
    return null;
  }
}

// ============================================================================
// SAMPLE GENERATOR (Phase 1 extension for Phase 2)
// ============================================================================

interface SamplePost {
  type: PostType;
  content: string;
  imagePrompt: string;
}

export async function generateSamplePosts(
  businessName: string,
  niche: string,
  description?: string
): Promise<SamplePost[]> {
  const postTypes: PostType[] = ['engagement', 'product', 'social_proof'];
  const samples: SamplePost[] = [];

  for (const postType of postTypes) {
    try {
      const systemPrompt = `${BASE_SYSTEM_PROMPT}

${POST_TYPE_PROMPTS[postType]}

Write in NATURAL TAGLISH (mix Tagalog and English)
Tone: friendly and approachable

BUSINESS CONTEXT:
- Business Name: ${businessName}
- Niche/Industry: ${niche}
${description ? `- Description: ${description}` : ''}

This is a SAMPLE to show the client what we can create. Make it impressive!`;

      const completion = await openai.chat.completions.create({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: systemPrompt },
          { 
            role: 'user', 
            content: `Create an impressive sample ${postType} post for ${businessName} to show our capabilities.` 
          },
        ],
        temperature: 0.8,
        max_tokens: 400,
      });

      const content = completion.choices[0]?.message?.content?.trim();
      
      if (content) {
        const mockClient: Client = {
          id: 'sample',
          business_name: businessName,
          niche,
          description,
          preferred_language: 'taglish',
          brand_voice: 'friendly',
          posting_timezone: 'Asia/Manila',
          subscription_tier: 'starter',
          monthly_fee: 2000,
          status: 'active',
          facebook_connected: false,
          onboarding_completed: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };

        const imagePrompt = generateImagePrompt(mockClient, postType, content);

        samples.push({
          type: postType,
          content,
          imagePrompt,
        });
      }
    } catch (error) {
      console.error(`Error generating sample ${postType} post:`, error);
    }

    // Small delay between requests
    await new Promise(resolve => setTimeout(resolve, 300));
  }

  return samples;
}
