export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  category: "Creative Layouts" | "Performance Ads" | "Growth Strategy" | "Bespoke Web" | "Social Curation";
  categoryKey: string;
  impactMetrics: { label: string; value: string }[];
  summary: string;
  challenge: string;
  solution: string;
  resultsText: string;
  galleryUrls: string[];
  mainImageUrl: string;
  tags: string[];
  deliverables: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "luxe-visual-identity",
    title: "Rebranding a Century-Old Silk & Decor House",
    client: "Aranya Silks & Co.",
    category: "Creative Layouts",
    categoryKey: "creative",
    impactMetrics: [
      { label: "Domestic Store Traffic Lift", value: "115%" },
      { label: "Social Following Grew", value: "45K+" },
      { label: "Unboxing Video Saves", value: "24K+" }
    ],
    summary: "Refined Aranya's traditional handloom heritage for modern digital consumers, using editorial style guidelines, custom packaging design, and highly curated social assets.",
    challenge: "Aranya silks held incredible heritage but felt detached for Indian millennials shopping online. Over-complicated branding made it difficult to scale their Shopify and Instagram channels.",
    solution: "We engineered a clean custom typography pairing utilizing space, luxurious gold-slate color ranges, and highly-stylized vertical social styling featuring detailed artisans.",
    resultsText: "The rebranding yielded massive cultural resonance, establishing Aranya as a premium, highly-sought-after craft label for wedding and luxury spaces, leading to organic coverage.",
    mainImageUrl: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop",
    galleryUrls: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1481437156560-3205f6a55735?q=80&w=600&auto=format&fit=crop"
    ],
    tags: ["Visual Systems", "Logo Engineering", "Luxury Identity"],
    deliverables: ["Aesthetic Branding Handbook", "Typography Design Guidelines", "Bespoke Packaging Box Mockups", "30 Curator Layout Presets"]
  },
  {
    id: "merchant-activation-reels",
    title: "Going Viral with Digital Payments in Tier 2 India",
    client: "RupeeCard Fintech",
    category: "Social Curation",
    categoryKey: "social",
    impactMetrics: [
      { label: "Interactive Video Loops", value: "12M+" },
      { label: "App Signups Generated", value: "180K" },
      { label: "Organic Trend Track Audios", value: "5.4K" }
    ],
    summary: "Engineered a trend-jacking micro-video movement on Instagram Reels and YouTube Shorts highlighting digital security benefits for everyday corner merchants.",
    challenge: "Local corner shopkeepers in tier-2 micro-cities were highly skeptical of paying terminal charges, leaning heavily toward hard currency trades.",
    solution: "We launched an educational organic comedy reel loop featuring loved regional micro-influencers playing character roles using standard local dialects.",
    resultsText: "The videos went viral, completely removing regional resistance. Merchant signups exceeded internal targets within our first quarter of implementation.",
    mainImageUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=800&auto=format&fit=crop",
    galleryUrls: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1563013544-824ae1d704d3?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop"
    ],
    tags: ["Reels Loop", "Viral Storytelling", "Fintech Scaling"],
    deliverables: ["48 Video Scripts & Directing Boards", "Video Editing Loops", "Micro-Influencer Logistics", "Sentiment Analytics Matrix"]
  },
  {
    id: "performance-leads-hni",
    title: "Aperture Real Estate Lead Acquisition Scaling",
    client: "Skypoint Heights",
    category: "Performance Ads",
    categoryKey: "performance",
    impactMetrics: [
      { label: "Valid Lead Quality Boost", value: "240%" },
      { label: "Average CPL Reduced By", value: "42%" },
      { label: "Total Asset Bookings Made", value: "₹48Cr+" }
    ],
    summary: "Built highly-curated coordinate funnel landing pages paired with advanced Meta & Google lookalike bidding to acquire ultra hni residential buyers.",
    challenge: "Traditional broad real estate ad spending was plagued with junk contact details, leading to wasted sales hours calling unqualified leads.",
    solution: "We placed custom eligibility quizzes in our landing stacks, qualifying net incomes, timeline target gates, and direct investment parameters.",
    resultsText: "While raw lead counts decreased, verified client quality skyrocketed, allowing the core sales team to close deals faster and optimize performance parameters.",
    mainImageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    galleryUrls: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop"
    ],
    tags: ["Meta Ads", "HNI Qualification", "Lead Funnel CRO"],
    deliverables: ["Dynamic Asset Creative Assets", "Multi-Tier Smart Qualification Funnel", "Attribution Logging Tracker Setup", "Weekly Ad Spend Adjustments"]
  },
  {
    id: "sustainable-clean-cro",
    title: "Scaling Direct E-Commerce Conversions Without Discounts",
    client: "PurePrana Nutrition",
    category: "Bespoke Web",
    categoryKey: "web",
    impactMetrics: [
      { label: "Average Checkout Completion", value: "+38%" },
      { label: "Digital Sales Expanded By", value: "3.2x" },
      { label: "Core Web Vitals Metric", value: "98/100" }
    ],
    summary: "Designed and built a fast custom shopping flow utilizing premium animations, clean typography scales, and a responsive mobile cart system.",
    challenge: "High checkout load lags and messy cart transitions triggered cart abandonment rates of over 78% on mobile devices.",
    solution: "We re-coded their storefront utilizing a clean React framework with a modular and responsive drawer-cart, removing non-essential script weights entirely.",
    resultsText: "The resulting clean storefront loaded under 1.1s. Checkout completions spiked instantly and sustained momentum without running coupon incentives.",
    mainImageUrl: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=800&auto=format&fit=crop",
    galleryUrls: [
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1472851294608-062f824d296e?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop"
    ],
    tags: ["Shopify Liquid", "Core Web Vitals", "Custom Commerce Flow"],
    deliverables: ["Fast Store Design System", "Liquid Custom Integrations", "Unified Order Retargeting Tags", "Responsive Checkout Interface"]
  }
];
