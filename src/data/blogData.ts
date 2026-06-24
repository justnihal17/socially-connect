export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  publishDate: string;
  readTime: string;
  imageUrl: string;
  author: {
    name: string;
    role: string;
    avatarUrl: string;
  };
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "reels-algorithm-framework",
    title: "Cracking Code: The Quantitative Blueprint to Virality on Modern Social Networks",
    excerpt: "Analyze our detailed data-backed process for audio overlay selection, pacing frames, and metric hooks to drive real organic traffic.",
    content: `
      In the modern social media landscape, success is rarely a stroke of luck. It is the result of continuous, systematic planning and analysis of platform metrics.
      
      At SociallyConnect, we analyze vertical video channels like scientists. In this article, we outline our complete quantitative framework to maximize reach and engagement.

      ### 1. The Power of Metric Hooks
      Most videos lose more than half of their viewers within the first 1.5 seconds. If your viewer clicks away, the platform's recommendation engine will deprioritize your content.
      
      To prevent this, you can structure your video hooks in these ways:
      - **Visual Disruption**: Introduce sudden, high-contrast visual motion in the first frame.
      - **Text Inversion**: Place a bold, counter-intuitive title statement across the center.
      - **Auditory Alignment**: Synchronize the action of your video with a trending audio track.

      ### 2. Pacing Frames and Screen Layouts
      Keep your video segments fast-paced and highly visual. We recommend staying within the **0.8 to 1.4-second** cut range per shot to maintain audience interest.
      - Use clear, centered captions to help viewers follow along in noisy environments.
      - Keep text overlays high on the screen to avoid being covered by interface icons (likes, shares, comments).

      ### 3. Audio & Tag Selection Strategy
      - Always choose audio tracks with growing popular momentum (typically with fewer than 15K total video uploads).
      - Maintain a consistent posting schedule to signal reliable quality to platform crawlers.
    `,
    category: "Social Playbooks",
    categoryKey: "social",
    readTime: "5 min read",
    publishDate: "June 08, 2026",
    imageUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=800&auto=format&fit=crop",
    author: {
      name: "Rohan Deshmukh",
      role: "Director of Organic Curation",
      avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
    },
    isFeatured: true
  },
  {
    id: "shopify-cro-speed-secrets",
    title: "Eliminating heavy apps to double mobile conversion rates",
    excerpt: "How our team replaced generic theme scripts with native custom Liquid code to achieve a fast, high-converting checkout experience.",
    content: `
      In e-commerce, every 100 milliseconds of loading lag can reduce conversion rates by up to 7%.
      
      Most Shopify stores are burdened with heavy app scripts that slow down page loads and frustrate mobile shoppers. Here is our step-by-step guide to custom shopify code optimization.

      ### The App Bloat Problem
      While Shopify's app store makes it easy to add features, each installation inserts external JavaScript scripts that disrupt of your browser's loading sequence, slowing down your site.
      
      ### Our Optimization Steps
      1. **Optimize Image Assets**: Convert display and detail banners to lightweight modern formats.
      2. **Code Native Solutions**: Replace complex popup and upsell apps with custom theme scripts.
      3. **Build Responsive Carts**: Replace slow standard cart pages with fast, interactive mobile drawer carts.
    `,
    category: "Technical",
    categoryKey: "technical",
    readTime: "6 min read",
    publishDate: "May 28, 2026",
    imageUrl: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop",
    author: {
      name: "Mayank Sen",
      role: "Lead Systems Architect",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
    }
  },
  {
    id: "b2b-lead-gen-google",
    title: "Structuring selective ad campaigns to acquire high-value sales leads",
    excerpt: "Learn how to filter out unqualified search traffic and focus your marketing spend on decision-makers active in your sector.",
    content: `
      Running standard digital ad campaigns often results in a high volume of low-quality, unqualified contact details, which drains sales resources.
      
      Instead, you can structure selective advertising funnels designed to focus your budget on enterprise decision-makers.

      ### Key Strategies for Lead Qualification
      - **Precise Search Intent**: Focus parameters on exact-match searches containing clear purchase intent signals.
      - **Filter Unqualified Clicks**: Build out detailed negative keyword lists to exclude transactional, tutorial, or DIY search queries.
      - **In-Depth Qualifying Funnels**: Use quick custom qualification questionnaires in your landing pages to filter for budget, company size, and business needs.
    `,
    category: "Growth",
    categoryKey: "growth",
    readTime: "4 min read",
    publishDate: "April 15, 2026",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    author: {
      name: "Aditya Roy",
      role: "VP Acquisition Marketing",
      avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop"
    }
  }
];
