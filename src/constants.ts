export interface Template {
  id: string;
  name: string;
  description: string;
  icon: string;
  prompt: string;
}

export const TEMPLATES: Template[] = [
  {
    id: 'blog-post',
    name: 'Blog Post',
    description: 'Full-length SEO optimized blog articles.',
    icon: 'Edit3',
    prompt: 'Write a comprehensive, SEO-friendly blog post about '
  },
  {
    id: 'social-media',
    name: 'Social Media',
    description: 'Engaging captions for Instagram, LinkedIn, and Twitter.',
    icon: 'Share2',
    prompt: 'Generate 5 engaging social media captions for '
  },
  {
    id: 'email-copy',
    name: 'Email Marketing',
    description: 'High-converting email sequences and newsletters.',
    icon: 'Mail',
    prompt: 'Write a persuasive email marketing campaign for '
  },
  {
    id: 'product-description',
    name: 'Product Description',
    description: 'Compelling descriptions that drive sales.',
    icon: 'ShoppingBag',
    prompt: 'Write a catchy product description for '
  }
];

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$19/mo',
    features: [
      '5,000 words per month',
      'All basic templates',
      'Community support',
      'SEO analyzer'
    ]
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$59/mo',
    features: [
      '50,000 words per month',
      'All templates & custom ideas',
      'Priority support',
      'Advanced SEO analyzer',
      'Team collaboration'
    ],
    recommended: true
  },
  {
    id: 'business',
    name: 'Business',
    price: '$199/mo',
    features: [
      'Unlimited words',
      'Dedicated account manager',
      'API access',
      'Custom AI training',
      'SSO & white-labeling'
    ]
  }
];

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: 'AI Writing' | 'SEO Tips' | 'Content Marketing';
  readTime: string;
  image: string;
  content: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'semantic-content-2024',
    title: 'The Evolution of Semantic Content Creation in 2024',
    excerpt: 'Discover how the latest advancements in LLMs are reshaping how marketing teams collaborate with AI to produce high-intent long-form content.',
    category: 'AI Writing',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    content: `
# The Evolution of Semantic Content Creation in 2024

In the rapidly shifting landscape of digital marketing, "semantic" content has moved from a buzzword to a critical survival requirement. As search engines like Google move toward SGE (Search Generative Experience), the way we structure our content for AI understanding is more important than ever.

## Why Semantics Matter
AI doesn't just read words anymore; it measures intent. If your content doesn't answer the *why* behind a query, it won't rank.

## How to Prepare
1. Focus on topical authority.
2. Use LSI (Latent Semantic Indexing) naturally.
3. Leverage AI tools to draft, but humanize to connect.
    `
  },
  {
    id: 'scaling-content-voice',
    title: 'Scaling Content Without Sacrificing Brand Voice',
    excerpt: 'How to train AI models on your specific brand guidelines to maintain consistency across thousands of articles.',
    category: 'Content Marketing',
    readTime: '12 min read',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800',
    content: "Full content for scaling content..."
  },
  {
    id: 'prompt-engineering-masterclass',
    title: 'Why Your Prompts Fail: A Masterclass in Engineering',
    excerpt: 'Beyond \"write a blog post\"—learn the structural prompt engineering techniques used by top content agencies.',
    category: 'AI Writing',
    readTime: '15 min read',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4638d9f8d?auto=format&fit=crop&q=80&w=800',
    content: "Full content for prompt engineering..."
  },
  {
    id: 'seo-checklist-2024',
    title: 'The Ultimate SEO Checklist for 2024',
    excerpt: 'A step-by-step guide to ensuring your articles rank on page 1 of search engines.',
    category: 'SEO Tips',
    readTime: '10 min read',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    content: "Full content for SEO checklist..."
  },
  {
    id: 'ai-content-workflow',
    title: 'Building a 10k/mo Content Agency with AI',
    excerpt: 'The exact business model and automation stack used to build a high-profit content agency.',
    category: 'Content Marketing',
    readTime: '20 min read',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800',
    content: "Full content for content agency..."
  }
];
