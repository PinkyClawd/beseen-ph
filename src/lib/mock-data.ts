/**
 * BE SEEN.PH - Mock Data
 * UI/UX Development - Static Data for All Pages
 */

import type { Client, Post, PostStatus, PostType } from '@/types/database';
import type { Article, DirectoryListing, DirectoryCategoryConfig, ArticleCategory } from '@/types/content';

// ============================================================================
// MOCK CLIENTS (Phase 2 - Admin Dashboard)
// ============================================================================

export const MOCK_CLIENTS: Client[] = [
  {
    id: '1',
    created_at: '2024-01-15T08:00:00Z',
    updated_at: '2024-02-01T10:00:00Z',
    business_name: 'Mang Inasal Pampanga',
    niche: 'restaurant',
    description: 'Filipino BBQ restaurant serving the famous chicken inasal with unlimited rice',
    contact_name: 'Juan Dela Cruz',
    email: 'juan@manginasal.ph',
    phone: '09171234567',
    subscription_tier: 'starter',
    monthly_fee: 2000,
    status: 'active',
    facebook_connected: true,
    facebook_page_name: 'Mang Inasal Pampanga',
    facebook_page_id: '123456789',
    preferred_language: 'taglish',
    posting_timezone: 'Asia/Manila',
    brand_voice: 'friendly',
    onboarding_completed: true,
  },
  {
    id: '2',
    created_at: '2024-01-20T09:00:00Z',
    updated_at: '2024-02-01T11:00:00Z',
    business_name: 'Glamour Salon Angeles',
    niche: 'salon',
    description: 'Premium hair and beauty salon in the heart of Angeles City',
    contact_name: 'Maria Santos',
    email: 'maria@glamoursalon.ph',
    phone: '09187654321',
    subscription_tier: 'growth',
    monthly_fee: 5000,
    status: 'active',
    facebook_connected: true,
    facebook_page_name: 'Glamour Salon',
    facebook_page_id: '987654321',
    preferred_language: 'taglish',
    posting_timezone: 'Asia/Manila',
    brand_voice: 'luxury',
    onboarding_completed: true,
  },
  {
    id: '3',
    created_at: '2024-02-01T10:00:00Z',
    updated_at: '2024-02-01T10:00:00Z',
    business_name: 'Pampanga Pet Care',
    niche: 'pet store',
    description: 'One-stop pet shop and grooming center',
    contact_name: 'Pedro Gomez',
    email: 'pedro@pampangapets.ph',
    phone: '09191234567',
    subscription_tier: 'starter',
    monthly_fee: 2000,
    status: 'trial',
    facebook_connected: false,
    preferred_language: 'taglish',
    posting_timezone: 'Asia/Manila',
    brand_voice: 'friendly',
    onboarding_completed: false,
  },
  {
    id: '4',
    created_at: '2024-01-10T08:00:00Z',
    updated_at: '2024-01-25T14:00:00Z',
    business_name: 'Dental Care Plus',
    niche: 'dental clinic',
    description: 'Modern dental clinic with state-of-the-art equipment',
    contact_name: 'Dr. Sarah Lim',
    email: 'dr.sarah@dentalcare.ph',
    phone: '09183334444',
    subscription_tier: 'premium',
    monthly_fee: 10000,
    status: 'active',
    facebook_connected: true,
    facebook_page_name: 'Dental Care Plus',
    facebook_page_id: '456789123',
    preferred_language: 'english',
    posting_timezone: 'Asia/Manila',
    brand_voice: 'professional',
    onboarding_completed: true,
  },
  {
    id: '5',
    created_at: '2024-01-05T07:00:00Z',
    updated_at: '2024-01-30T16:00:00Z',
    business_name: 'Fitness Hub Clark',
    niche: 'gym',
    description: '24/7 fitness center with personal training',
    contact_name: 'Mike Johnson',
    email: 'mike@fitnesshub.ph',
    phone: '09197778888',
    subscription_tier: 'growth',
    monthly_fee: 5000,
    status: 'paused',
    facebook_connected: true,
    facebook_page_name: 'Fitness Hub',
    facebook_page_id: '789123456',
    preferred_language: 'taglish',
    posting_timezone: 'Asia/Manila',
    brand_voice: 'casual',
    onboarding_completed: true,
  },
];

// ============================================================================
// MOCK POSTS (Phase 2 - Content Calendar)
// ============================================================================

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    created_at: '2024-02-01T08:00:00Z',
    updated_at: '2024-02-01T08:00:00Z',
    client_id: '1',
    content: 'Craving for something delicious? 🍗 Try our famous Chicken Inasal with UNLIMITED RICE! Perfect for lunch with the family. Visit us today! #MangInasal #UnliRice #FilipinoFood',
    type: 'product' as PostType,
    scheduled_date: '2024-02-05',
    scheduled_time: '11:00',
    scheduled_for: '2024-02-05T11:00:00+08:00',
    status: 'scheduled' as PostStatus,
    image_prompt: 'Delicious grilled chicken inasal with rice, Filipino food, warm lighting',
    ai_prompt: 'Product showcase post for Mang Inasal',
    ai_model: 'gpt-4o',
    requires_revision: false,
    retry_count: 0,
  },
  {
    id: '2',
    created_at: '2024-02-01T09:00:00Z',
    updated_at: '2024-02-01T10:00:00Z',
    client_id: '1',
    content: 'Sino ang team lunch dyan? 🙋‍♀️ Tag your lunch buddies! Anong favorite nyo sa Mang Inasal? Comment below! 👇',
    type: 'engagement' as PostType,
    scheduled_date: '2024-02-04',
    scheduled_time: '12:00',
    scheduled_for: '2024-02-04T12:00:00+08:00',
    status: 'published' as PostStatus,
    published_at: '2024-02-04T12:00:00Z',
    published_post_id: 'fb_123456',
    published_url: 'https://facebook.com/post/123456',
    likes_count: 45,
    comments_count: 12,
    shares_count: 8,
    ai_prompt: 'Engagement post asking about favorites',
    ai_model: 'gpt-4o',
    requires_revision: false,
    retry_count: 0,
  },
  {
    id: '3',
    created_at: '2024-02-02T10:00:00Z',
    updated_at: '2024-02-02T10:00:00Z',
    client_id: '2',
    content: '✨ New Year, New Hair! ✨ Book your appointment today and get 20% OFF on all hair treatments! Transform your look with Glamour Salon. Valid until Feb 15 only! 💇‍♀️',
    type: 'promotional' as PostType,
    scheduled_date: '2024-02-06',
    scheduled_time: '14:00',
    scheduled_for: '2024-02-06T14:00:00+08:00',
    status: 'pending_approval' as PostStatus,
    image_prompt: 'Beautiful salon interior, hair transformation, professional setting',
    ai_prompt: 'Promotional post for salon discount',
    ai_model: 'gpt-4o',
    requires_revision: false,
    retry_count: 0,
  },
  {
    id: '4',
    created_at: '2024-02-02T11:00:00Z',
    updated_at: '2024-02-02T11:00:00Z',
    client_id: '2',
    content: '"Ang ganda ng hair ko after visit to Glamour Salon!" - Ms. Anna, loyal client since 2023 💕 Thank you for trusting us! Share your experience and tag us! #GlamourSalon #HappyClient',
    type: 'social_proof' as PostType,
    scheduled_date: '2024-02-07',
    scheduled_time: '16:00',
    scheduled_for: '2024-02-07T16:00:00+08:00',
    status: 'pending_approval' as PostStatus,
    ai_prompt: 'Testimonial post with client feedback',
    ai_model: 'gpt-4o',
    requires_revision: false,
    retry_count: 0,
  },
  {
    id: '5',
    created_at: '2024-02-03T08:00:00Z',
    updated_at: '2024-02-03T08:00:00Z',
    client_id: '4',
    content: 'Did you know? 🦷 Regular dental check-ups every 6 months can prevent major dental problems! Prevention is better (and cheaper) than cure. Book your check-up today! 📞',
    type: 'educational' as PostType,
    scheduled_date: '2024-02-05',
    scheduled_time: '09:00',
    scheduled_for: '2024-02-05T09:00:00+08:00',
    status: 'scheduled' as PostStatus,
    image_prompt: 'Modern dental clinic, professional dentist, clean environment',
    ai_prompt: 'Educational post about dental health',
    ai_model: 'gpt-4o',
    requires_revision: false,
    retry_count: 0,
  },
];

// ============================================================================
// MOCK ARTICLES (Phase 3 - Content Site)
// ============================================================================

export const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    created_at: '2024-01-15T08:00:00Z',
    updated_at: '2024-01-15T08:00:00Z',
    slug: 'best-sisig-angeles-city',
    title: "Where to Find the Best Sisig in Angeles City: A Local's Guide",
    meta_description: 'Discover the top places to eat authentic Kapampangan sisig in Angeles City. From traditional to modern twists, find the best sisig spots.',
    keywords: ['sisig', 'angeles city', 'kapampangan food', 'best sisig', 'pampanga cuisine'],
    excerpt: 'Angeles City is the undisputed sisig capital of the Philippines. Here are the top spots where locals go for the perfect plate of sizzling sisig.',
    content: `<h2>The Origin of Sisig</h2>
    <p>Sisig, the iconic Kapampangan dish made from pig's face and ears, was born right here in Angeles City. Lucia Cunanan, fondly known as Aling Lucing, created this beloved dish in the 1970s.</p>
    <h2>Top Sisig Spots in Angeles City</h2>
    <h3>1. Aling Lucing's Sisig</h3>
    <p>The original and still one of the best. Located on Glaciano Valdez Street, this unassuming spot serves the authentic sisig that started it all.</p>
    <h3>2. Mila's Tokwa't Baboy</h3>
    <p>While famous for their tokwa't baboy, Mila's sisig is equally legendary. Their version has a unique texture that keeps locals coming back.</p>
    <h3>3. Bobby's Sisig</h3>
    <p>A favorite among night owls, Bobby's serves sisig until the early morning hours. Their spicy version is particularly popular.</p>
    <h2>What Makes Great Sisig</h2>
    <ul>
      <li>Fresh ingredients from local markets</li>
      <li>Perfect balance of crispy and chewy textures</li>
      <li>Right amount of sourness from calamansi</li>
      <li>Spice level that complements without overwhelming</li>
    </ul>`,
    category: 'food' as ArticleCategory,
    subcategory: 'Restaurant Reviews',
    tags: ['food', 'sisig', 'angeles city', 'pampanga', 'kapampangan'],
    city: 'Angeles City',
    province: 'Pampanga',
    is_local_content: true,
    featured_image: 'https://images.unsplash.com/photo-1541544744-375cfed75400?w=800',
    ai_generated: true,
    ai_model: 'gpt-4o',
    human_edited: false,
    status: 'published',
    published_at: '2024-01-15T08:00:00Z',
    author: 'Julie Santos',
    view_count: 1240,
    share_count: 45,
    has_affiliate_links: false,
  },
  {
    id: '2',
    created_at: '2024-01-20T09:00:00Z',
    updated_at: '2024-01-20T09:00:00Z',
    slug: 'top-things-to-do-clark-pampanga',
    title: 'Top 10 Things to Do in Clark, Pampanga: 2024 Travel Guide',
    meta_description: 'Plan your perfect trip to Clark, Pampanga with our comprehensive guide to attractions, activities, and hidden gems.',
    keywords: ['clark pampanga', 'things to do', 'travel guide', 'clark attractions'],
    excerpt: 'From hot air balloon festivals to duty-free shopping, Clark offers something for everyone. Here are the top 10 experiences you shouldn\'t miss.',
    content: `<h2>Why Visit Clark?</h2>
    <p>Clark Freeport Zone has transformed from a former US military base into a thriving tourism and business hub.</p>
    <h2>Top Attractions</h2>
    <h3>1. Clark International Hot Air Balloon Festival</h3>
    <p>Held annually, this spectacular event features colorful hot air balloons from around the world.</p>
    <h3>2. Dinosaur Island</h3>
    <p>Perfect for families, this prehistoric-themed park features life-sized animatronic dinosaurs.</p>
    <h3>3. Aqua Planet</h3>
    <p>One of Asia's newest and most modern water parks, featuring world-class slides and wave pools.</p>
    <h2>Shopping and Dining</h2>
    <p>Clark is home to SM City Clark, the largest shopping mall in Central Luzon.</p>`,
    category: 'travel' as ArticleCategory,
    subcategory: 'Destinations',
    tags: ['travel', 'clark', 'pampanga', 'attractions', 'tourism'],
    city: 'Clark',
    province: 'Pampanga',
    is_local_content: true,
    featured_image: 'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=800',
    ai_generated: true,
    ai_model: 'gpt-4o',
    human_edited: true,
    status: 'published',
    published_at: '2024-01-20T09:00:00Z',
    author: 'Julie Santos',
    view_count: 2890,
    share_count: 128,
    has_affiliate_links: true,
    affiliate_links: [
      { text: 'Book Clark Hotels', url: 'https://booking.com', type: 'other' },
      { text: 'Hot Air Balloon Tickets', url: 'https://klook.com', type: 'other' },
    ],
  },
  {
    id: '3',
    created_at: '2024-01-25T10:00:00Z',
    updated_at: '2024-01-25T10:00:00Z',
    slug: 'ofw-remittance-guide-2024',
    title: 'Complete OFW Remittance Guide 2024: Best Ways to Send Money to the Philippines',
    meta_description: 'Compare the best remittance options for OFWs. Find lowest fees, best exchange rates, and fastest transfer times.',
    keywords: ['ofw', 'remittance', 'send money philippines', 'money transfer'],
    excerpt: 'Sending money home shouldn\'t cost a fortune. Our comprehensive guide compares all major remittance services to help you get the best deal.',
    content: `<h2>The Real Cost of Sending Money Home</h2>
    <p>For millions of Overseas Filipino Workers (OFWs), remittances are a lifeline for families back home.</p>
    <h2>Best Remittance Options</h2>
    <h3>1. Wise (formerly TransferWise)</h3>
    <p>Known for transparent fees and real exchange rates. Great for bank-to-bank transfers.</p>
    <h3>2. Remitly</h3>
    <p>Offers both economy and express options. First-time users often get promotional rates.</p>
    <h3>3. Western Union</h3>
    <p>Still the most accessible with thousands of pickup locations across the Philippines.</p>
    <h2>Tips to Save on Remittances</h2>
    <p>Compare rates regularly and send larger amounts less frequently to reduce fee impact.</p>`,
    category: 'ofw' as ArticleCategory,
    subcategory: 'Remittance',
    tags: ['ofw', 'remittance', 'money transfer', 'finance', 'tips'],
    is_local_content: false,
    featured_image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800',
    ai_generated: true,
    ai_model: 'gpt-4o',
    human_edited: false,
    status: 'published',
    published_at: '2024-01-25T10:00:00Z',
    author: 'Pinky AI',
    view_count: 4560,
    share_count: 234,
    has_affiliate_links: true,
    affiliate_links: [
      { text: 'Try Wise for Free', url: 'https://wise.com', type: 'other' },
    ],
  },
  {
    id: '4',
    created_at: '2024-01-30T08:00:00Z',
    updated_at: '2024-01-30T08:00:00Z',
    slug: 'small-business-marketing-tips-philippines',
    title: '10 Proven Marketing Tips for Small Businesses in the Philippines',
    meta_description: 'Learn effective marketing strategies that work for Filipino small businesses. From social media to local SEO, grow your business today.',
    keywords: ['small business', 'marketing', 'philippines', 'business tips'],
    excerpt: 'Growing your small business doesn\'t require a big budget. These proven marketing strategies have helped hundreds of Filipino entrepreneurs succeed.',
    content: `<h2>Why Traditional Marketing Doesn't Work Anymore</h2>
    <p>The Philippine market has changed. While soft launches with balloons still happen, smart business owners are going digital.</p>
    <h2>10 Marketing Strategies That Work</h2>
    <h3>1. Facebook is Still King</h3>
    <p>With 90+ million Filipinos on Facebook, your business needs a professional page.</p>
    <h3>2. Google Business Profile</h3>
    <p>Claim your listing. When someone searches "restaurant near me," you want to appear.</p>
    <h3>3. TikTok for Business</h3>
    <p>The fastest-growing platform in the Philippines. Even simple behind-the-scenes content can go viral.</p>
    <h2>Start Small, Scale Smart</h2>
    <p>Pick 2-3 strategies that fit your business and do them well.</p>`,
    category: 'business' as ArticleCategory,
    subcategory: 'Marketing',
    tags: ['business', 'marketing', 'small business', 'tips', 'philippines'],
    is_local_content: false,
    featured_image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    ai_generated: true,
    ai_model: 'gpt-4o',
    human_edited: false,
    status: 'published',
    published_at: '2024-01-30T08:00:00Z',
    author: 'Pinky AI',
    view_count: 3120,
    share_count: 189,
    has_affiliate_links: false,
  },
  {
    id: '5',
    created_at: '2024-02-01T09:00:00Z',
    updated_at: '2024-02-01T09:00:00Z',
    slug: 'chicken-adobo-recipe-authentic',
    title: "Authentic Filipino Chicken Adobo Recipe: Lola's Secret Method",
    meta_description: 'Learn how to cook authentic Filipino chicken adobo with this heirloom recipe passed down through generations.',
    keywords: ['chicken adobo recipe', 'filipino recipe', 'adobo', 'filipino food'],
    excerpt: 'The secret to perfect adobo isn\'t just the ingredients—it\'s the technique. Learn Lola\'s time-tested method for the most flavorful chicken adobo.',
    content: `<h2>What Makes Perfect Adobo</h2>
    <p>Every Filipino family has their own adobo recipe. This recipe balances all the elements that make adobo the Philippines' unofficial national dish.</p>
    <h2>Ingredients</h2>
    <ul>
      <li>1 kg chicken (thighs and legs work best)</li>
      <li>1/2 cup soy sauce</li>
      <li>1/3 cup vinegar (cane or coconut)</li>
      <li>1 head garlic, crushed</li>
      <li>1 bay leaf</li>
      <li>1 tsp whole peppercorns</li>
    </ul>
    <h2>Lola's Secret Method</h2>
    <h3>Step 1: The Marinade</h3>
    <p>Marinate chicken in soy sauce, half the garlic, and peppercorns for at least 30 minutes.</p>
    <h3>Step 2: Brown the Chicken</h3>
    <p>Heat oil in a heavy pot. Brown chicken pieces on all sides.</p>
    <h3>Step 3: The Simmer</h3>
    <p>Add marinade, vinegar, water, and bay leaf. Do NOT stir after adding vinegar—let it boil first.</p>
    <h2>Serving Suggestions</h2>
    <p>Serve with steaming white rice and atchara. Perfect for Sunday family lunches.</p>`,
    category: 'food' as ArticleCategory,
    subcategory: 'Recipes',
    tags: ['recipe', 'adobo', 'chicken', 'filipino food', 'cooking'],
    is_local_content: false,
    featured_image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800',
    ai_generated: true,
    ai_model: 'gpt-4o',
    human_edited: false,
    status: 'published',
    published_at: '2024-02-01T09:00:00Z',
    author: 'Julie Santos',
    view_count: 6780,
    share_count: 456,
    has_affiliate_links: false,
  },
];

// ============================================================================
// MOCK DIRECTORY LISTINGS (Phase 4 - Business Directory)
// ============================================================================

export const MOCK_LISTINGS: DirectoryListing[] = [
  {
    id: '1',
    created_at: '2024-01-10T08:00:00Z',
    updated_at: '2024-01-10T08:00:00Z',
    name: "Mang Inasal Angeles",
    slug: 'mang-inasal-angeles',
    description: 'Authentic Filipino BBQ restaurant serving the famous chicken inasal with unlimited rice. A local favorite for family dining and casual meals.',
    address: 'MacArthur Highway, Balibago',
    city: 'Angeles City',
    province: 'Pampanga',
    phone: '09171234567',
    email: 'angeles@manginasal.com',
    category: 'restaurant',
    subcategories: ['Filipino Food', 'BBQ', 'Fast Casual'],
    amenities: ['Air Conditioning', 'Parking', 'WiFi', 'Family Friendly'],
    services: ['Dine-in', 'Takeout', 'Delivery', 'Unlimited Rice'],
    photos: ['https://images.unsplash.com/photo-1541544744-375cfed75400?w=400'],
    price_range: 1,
    average_rating: 4.5,
    review_count: 328,
    is_featured: true,
    is_verified: true,
    is_claimed: true,
    status: 'active',
    listing_tier: 'premium',
    view_count: 4520,
    click_to_call_count: 234,
    click_to_map_count: 189,
    keywords: ['chicken inasal', 'filipino food', 'unli rice', 'angeles city restaurant'],
  },
  {
    id: '2',
    created_at: '2024-01-12T09:00:00Z',
    updated_at: '2024-01-12T09:00:00Z',
    name: "Toll House Restaurant",
    slug: 'toll-house-restaurant',
    description: 'Home-style Filipino and American comfort food served in a cozy, nostalgic setting. Famous for their fried chicken and pancakes.',
    address: 'Fil-Am Friendship Highway, Clarkview',
    city: 'Angeles City',
    province: 'Pampanga',
    phone: '(045) 625 1234',
    email: 'info@tollhouse.ph',
    category: 'restaurant',
    subcategories: ['Comfort Food', 'Breakfast', 'Filipino-American'],
    amenities: ['Air Conditioning', 'Parking', 'WiFi', 'Outdoor Seating'],
    services: ['Dine-in', 'Takeout', 'Catering', 'Breakfast', 'Brunch'],
    photos: ['https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400'],
    price_range: 2,
    average_rating: 4.3,
    review_count: 256,
    is_featured: true,
    is_verified: true,
    is_claimed: true,
    status: 'active',
    listing_tier: 'premium',
    view_count: 3890,
    click_to_call_count: 198,
    click_to_map_count: 156,
    keywords: ['breakfast', 'fried chicken', 'pancakes', 'comfort food'],
  },
  {
    id: '3',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
    name: "Cafe Fleur",
    slug: 'cafe-fleur',
    description: 'Modern Filipino fusion cuisine in an elegant garden setting. Perfect for date nights and special celebrations.',
    address: 'L-463B Miranda Street, Sto. Rosario',
    city: 'Angeles City',
    province: 'Pampanga',
    phone: '09198765432',
    email: 'hello@cafefleur.ph',
    category: 'restaurant',
    subcategories: ['Fine Dining', 'Filipino Fusion', 'Garden Restaurant'],
    amenities: ['Air Conditioning', 'Parking', 'Outdoor Seating', 'Private Rooms', 'Full Bar'],
    services: ['Dine-in', 'Reservations', 'Private Dining', 'Wine Selection'],
    photos: ['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400'],
    price_range: 3,
    average_rating: 4.7,
    review_count: 189,
    is_featured: true,
    is_verified: true,
    is_claimed: true,
    status: 'active',
    listing_tier: 'premium',
    view_count: 3240,
    click_to_call_count: 167,
    click_to_map_count: 145,
    keywords: ['fine dining', 'filipino fusion', 'date night', 'special occasion'],
  },
  {
    id: '4',
    created_at: '2024-01-18T08:00:00Z',
    updated_at: '2024-01-18T08:00:00Z',
    name: "Coffee Project Clark",
    slug: 'coffee-project-clark',
    description: 'Instagram-worthy cafe with stunning floral interiors. Perfect spot for work, study, or catching up with friends over specialty coffee.',
    address: 'Clark Freeport Zone, Manuel A. Roxas Highway',
    city: 'Angeles City',
    province: 'Pampanga',
    phone: '09175557890',
    category: 'cafe',
    subcategories: ['Specialty Coffee', 'Study Cafe', 'Instagrammable'],
    amenities: ['Air Conditioning', 'WiFi', 'Power Outlets', 'Study Area', 'Instagrammable'],
    services: ['Dine-in', 'Takeout', 'Coffee Beans', 'Pastries'],
    photos: ['https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400'],
    price_range: 2,
    average_rating: 4.6,
    review_count: 234,
    is_featured: true,
    is_verified: true,
    is_claimed: true,
    status: 'active',
    listing_tier: 'premium',
    view_count: 4560,
    click_to_call_count: 123,
    click_to_map_count: 234,
    keywords: ['specialty coffee', 'instagram worthy', 'study spot', 'clark'],
  },
  {
    id: '5',
    created_at: '2024-01-20T09:00:00Z',
    updated_at: '2024-01-20T09:00:00Z',
    name: "David's Salon Angeles",
    slug: 'davids-salon-angeles',
    description: 'Premium hair salon offering the latest hair trends, color techniques, and treatments. Professional stylists trained in Manila.',
    address: 'SM City Clark, Manuel A. Roxas Highway',
    city: 'Angeles City',
    province: 'Pampanga',
    phone: '(045) 599 1234',
    category: 'salon',
    subcategories: ['Hair Salon', 'Color Specialists', 'Premium'],
    amenities: ['Air Conditioning', 'WiFi', 'TV', 'Refreshments'],
    services: ['Haircut', 'Hair Color', 'Rebond', 'Perm', 'Treatment', 'Hair Spa'],
    photos: ['https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400'],
    price_range: 3,
    average_rating: 4.3,
    review_count: 267,
    is_featured: true,
    is_verified: true,
    is_claimed: true,
    status: 'active',
    listing_tier: 'premium',
    view_count: 3240,
    click_to_call_count: 289,
    click_to_map_count: 178,
    keywords: ['hair salon', 'hair color', 'rebond', 'hair treatment'],
  },
  {
    id: '6',
    created_at: '2024-01-22T10:00:00Z',
    updated_at: '2024-01-22T10:00:00Z',
    name: "The Spa at Clark",
    slug: 'the-spa-clark',
    description: 'Luxury spa experience with professional therapists and premium products. Full range of massage and wellness treatments.',
    address: 'Widus Hotel, Clark Freeport Zone',
    city: 'Angeles City',
    province: 'Pampanga',
    phone: '(045) 288 1234',
    category: 'spa',
    subcategories: ['Luxury Spa', 'Hotel Spa', 'Wellness'],
    amenities: ['Air Conditioning', 'Private Rooms', 'Shower', 'Sauna', 'Jacuzzi', 'Parking'],
    services: ['Full Body Massage', 'Swedish', 'Shiatsu', 'Hot Stone', 'Body Scrub', 'Facial'],
    photos: ['https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400'],
    price_range: 3,
    average_rating: 4.7,
    review_count: 198,
    is_featured: true,
    is_verified: true,
    is_claimed: true,
    status: 'active',
    listing_tier: 'premium',
    view_count: 3670,
    click_to_call_count: 234,
    click_to_map_count: 198,
    keywords: ['luxury spa', 'massage', 'wellness', 'hotel spa'],
  },
  {
    id: '7',
    created_at: '2024-01-25T08:00:00Z',
    updated_at: '2024-01-25T08:00:00Z',
    name: "Gerochi Dental Clinic",
    slug: 'gerochi-dental-angeles',
    description: 'Modern dental clinic with state-of-the-art equipment. Experienced dentists providing comprehensive dental care.',
    address: '2nd Floor, Jenra Mall, Dau',
    city: 'Angeles City',
    province: 'Pampanga',
    phone: '(045) 322 9999',
    category: 'dental',
    subcategories: ['General Dentistry', 'Orthodontics', 'Cosmetic'],
    amenities: ['Air Conditioning', 'Modern Equipment', 'Parking', 'Wheelchair Accessible'],
    services: ['Dental Cleaning', 'Tooth Extraction', 'Fillings', 'Braces', 'Root Canal', 'Teeth Whitening'],
    photos: ['https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400'],
    price_range: 2,
    average_rating: 4.6,
    review_count: 145,
    is_featured: true,
    is_verified: true,
    is_claimed: true,
    status: 'active',
    listing_tier: 'premium',
    view_count: 2340,
    click_to_call_count: 312,
    click_to_map_count: 156,
    keywords: ['dentist', 'braces', 'dental cleaning', 'root canal'],
  },
  {
    id: '8',
    created_at: '2024-01-28T09:00:00Z',
    updated_at: '2024-01-28T09:00:00Z',
    name: "Pet Express Clark",
    slug: 'pet-express-clark',
    description: 'One-stop shop for all pet needs. Wide selection of premium pet food, accessories, and grooming services.',
    address: 'SM City Clark, Lower Ground Floor',
    city: 'Angeles City',
    province: 'Pampanga',
    phone: '(045) 599 4567',
    category: 'pet-store',
    subcategories: ['Pet Store', 'Pet Grooming', 'Pet Supplies'],
    amenities: ['Air Conditioning', 'Parking'],
    services: ['Pet Food', 'Pet Supplies', 'Grooming', 'Pet Accessories'],
    photos: ['https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400'],
    price_range: 2,
    average_rating: 4.3,
    review_count: 178,
    is_featured: false,
    is_verified: true,
    is_claimed: true,
    status: 'active',
    listing_tier: 'premium',
    view_count: 2890,
    click_to_call_count: 145,
    click_to_map_count: 123,
    keywords: ['pet store', 'pet food', 'dog food', 'cat food', 'pet grooming'],
  },
  {
    id: '9',
    created_at: '2024-01-29T10:00:00Z',
    updated_at: '2024-01-29T10:00:00Z',
    name: "Clark Parade Grounds",
    slug: 'clark-parade-grounds',
    description: 'A historic park and recreational area perfect for jogging, picnics, and outdoor activities. Features wide open spaces and jogging paths.',
    address: 'Clark Freeport Zone, Pampanga',
    city: 'Angeles City',
    province: 'Pampanga',
    category: 'place',
    subcategories: ['Park', 'Historical Site', 'Recreation'],
    amenities: ['Parking', 'Restrooms', 'Pet Friendly', 'Picnic Area', 'Jogging Path'],
    services: ['Sightseeing', 'Exercise', 'Events'],
    photos: ['https://images.unsplash.com/photo-1596230529625-7ee541fb331c?w=400'],
    average_rating: 4.8,
    review_count: 512,
    is_featured: true,
    is_verified: true,
    is_claimed: false,
    status: 'active',
    listing_tier: 'free',
    view_count: 5230,
    click_to_call_count: 0,
    click_to_map_count: 450,
    keywords: ['park', 'jogging', 'picnic', 'clark', 'outdoor'],
  },
  {
    id: '10',
    created_at: '2024-01-30T10:00:00Z',
    updated_at: '2024-01-30T10:00:00Z',
    name: "Deca Wakeboard Park",
    slug: 'deca-wakeboard-park',
    description: 'Premier wakeboarding destination in Pampanga. Suitable for beginners and pros. Equipment rental and lessons available.',
    address: 'Jose Abad Santos Avenue, Clark Freeport Zone',
    city: 'Angeles City',
    province: 'Pampanga',
    phone: '(045) 499 1100',
    category: 'activity',
    subcategories: ['Water Sports', 'Extreme Sports', 'Recreation'],
    amenities: ['Equipment Rental', 'Instructor', 'Shower', 'Locker Rental', 'Restaurant'],
    services: ['Wakeboarding', 'Lessons', 'Equipment Rental'],
    photos: ['https://images.unsplash.com/photo-1544551763-8dd40428e860?w=400'],
    price_range: 2,
    average_rating: 4.7,
    review_count: 345,
    is_featured: true,
    is_verified: true,
    is_claimed: true,
    status: 'active',
    listing_tier: 'premium',
    view_count: 4120,
    click_to_call_count: 289,
    click_to_map_count: 310,
    keywords: ['wakeboarding', 'water sports', 'clark', 'activity', 'fun'],
  },
  {
    id: '11',
    created_at: '2024-02-01T10:00:00Z',
    updated_at: '2024-02-01T10:00:00Z',
    name: "Aqua Planet",
    slug: 'aqua-planet',
    description: 'One of the biggest and most modern water parks in Asia. Features over 38 water slides and attractions.',
    address: 'Clark Freeport Zone, Pampanga',
    city: 'Angeles City',
    province: 'Pampanga',
    phone: '(045) 649 8500',
    category: 'activity',
    subcategories: ['Water Park', 'Theme Park', 'Family Fun'],
    amenities: ['Parking', 'Restrooms', 'Lockers', 'Food Court', 'Cabanas'],
    services: ['Water Slides', 'Wave Pool', 'Events'],
    photos: ['https://images.unsplash.com/photo-1533240332313-0db49b459ad6?w=400'],
    price_range: 3,
    average_rating: 4.6,
    review_count: 890,
    is_featured: true,
    is_verified: true,
    is_claimed: true,
    status: 'active',
    listing_tier: 'premium',
    view_count: 8900,
    click_to_call_count: 560,
    click_to_map_count: 780,
    keywords: ['water park', 'swimming', 'slides', 'aqua planet', 'clark'],
  },
];

// ============================================================================
// MOCK DATA HELPERS
// ============================================================================

export function getMockClientById(id: string): Client | null {
  return MOCK_CLIENTS.find(c => c.id === id) || null;
}

export function getMockActiveClients(): Client[] {
  return MOCK_CLIENTS.filter(c => c.status === 'active' || c.status === 'trial');
}

export function getMockPostsByClient(clientId: string): Post[] {
  return MOCK_POSTS.filter(p => p.client_id === clientId);
}

export function getMockPendingPosts(): Post[] {
  return MOCK_POSTS.filter(p => p.status === 'pending_approval');
}

export function getMockArticleBySlug(slug: string): Article | null {
  return MOCK_ARTICLES.find(a => a.slug === slug) || null;
}

export function getMockArticles(): Article[] {
  return MOCK_ARTICLES;
}

export function getMockListings(city?: string, category?: string): DirectoryListing[] {
  return MOCK_LISTINGS.filter(l => {
    if (city && l.city !== city) return false;
    if (category && l.category !== category) return false;
    return true;
  });
}

export function getMockListingBySlug(slug: string): DirectoryListing | null {
  return MOCK_LISTINGS.find(l => l.slug === slug) || null;
}

export function getMockCities(): string[] {
  return [...new Set(MOCK_LISTINGS.map(l => l.city))];
}

export function getMockCategoriesByCity(city: string): { category: string; count: number }[] {
  const cityListings = MOCK_LISTINGS.filter(l => l.city === city);
  const counts: Record<string, number> = {};
  cityListings.forEach(l => {
    counts[l.category] = (counts[l.category] || 0) + 1;
  });
  return Object.entries(counts).map(([category, count]) => ({ category, count }));
}

// Alias for compatibility with (public) routes
export async function getMockArticlesByCity(citySlug: string): Promise<Article[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return MOCK_ARTICLES.filter(a => 
    a.city?.toLowerCase().replace(/\s+/g, '-') === citySlug
  );
}

export async function getMockBusinesses(citySlug: string, categorySlug: string): Promise<DirectoryListing[]> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return MOCK_LISTINGS.filter(l => 
    l.city.toLowerCase().replace(/\s+/g, '-') === citySlug &&
    l.category === categorySlug
  );
}
