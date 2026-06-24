/**
 * Premium agency structural data model representing SociallyConnect metrics, services, and studies.
 */

export interface AgencyMetric {
  label: string;
  value: string;
  subtext: string;
}

export interface AgencyService {
  id: string;
  title: string;
  description: string;
  category: string;
  badge: string;
  bulletPoints: string[];
  metricsText: string;
}

export interface AgencyCaseStudy {
  id: string;
  client: string;
  title: string;
  category: string;
  percentageGrowth: string;
  growthMetric: string;
  summary: string;
  imageUrl: string;
  tags: string[];
}

export interface AgencyTestimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatarUrl: string;
}

export interface ProcessStep {
  step: string;
  name: string;
  text: string;
}

export const AGENCY_METRICS: AgencyMetric[] = [
  { label: "Active Brands Managed", value: "80+", subtext: "Across India, APAC & Middle East" },
  { label: "Total Video Views Generated", value: "250M+", subtext: "Organic viral reach for clients" },
  { label: "Ad Spend Managed", value: "₹15Cr+", subtext: "Optimized for maximum target ROI" },
  { label: "Average Campaign Growth", value: "310%", subtext: "Year-on-Year performance amplification" }
];

export const AGENCY_SERVICES: AgencyService[] = [
  {
    id: "social-media-management",
    title: "Social Media Management",
    description: "End-to-end management designed to grow an authentic communities. We execute custom organic social playbooks, static layouts, dynamic reels, and micro-content.",
    category: "creative",
    badge: "Most Popular",
    bulletPoints: [
      "Custom trend-jacking and audio curation",
      "Dynamic vertical video script & video editing",
      "Interactive audience engagement & community building",
      "In-depth sentiment & brand narrative analytics"
    ],
    metricsText: "+180% average organic reach boost within 90 days"
  },
  {
    id: "performance-marketing",
    title: "Performance & Growth Ads",
    description: "Paid acquisition campaigns engineered for extreme conversions. We split-test, automate scaling, and design high-conviction ad creatives across Google, Meta, and LinkedIn.",
    category: "growth",
    badge: "ROI Focused",
    bulletPoints: [
      "Dynamic pixel integrations and custom retargeting setups",
      "Advanced lookup bidding models & lookalike modeling",
      "Conversion Rate Optimization (CRO) landing tests",
      "Weekly analytics dashboards with direct attribution reporting"
    ],
    metricsText: "3.8x average ROAS (Return on Ad Spend) across client profiles"
  },
  {
    id: "brand-strategy-design",
    title: "Elite Brand Identity & Design",
    description: "Architecting iconic visual languages for startups and enterprise giants. We handcraft logos, visual system patterns, typography pairings, and full brand guideline manuals.",
    category: "branding",
    badge: "Strategic Assets",
    bulletPoints: [
      "Unique typography pairing and bespoke glyph design",
      "Comprehensive color psychology strategy guides",
      "Premium pitch deck and collateral production sets",
      "Digital corporate identity guideline booklets"
    ],
    metricsText: "100% vector-first responsive layouts ready for global print & screen"
  },
  {
    id: "web-app-development",
    title: "High Performance Web & App Dev",
    description: "Bespoke digital products utilizing high-performance tech stacks. Fast, gorgeous, responsive websites optimized for seamless conversions and stunning user experiences.",
    category: "tech",
    badge: "Premium Stack",
    bulletPoints: [
      "React, Vite, and Next.js custom application setups",
      "Ultra-fluid animations via modern animation libraries",
      "Search Engine Optimization (SEO) structured schemas",
      "Core Web Vitals scores exceeding 95% on mobile metrics"
    ],
    metricsText: "< 1.5s interactive paint load times for high page-rank"
  }
];

export const AGENCY_CASE_STUDIES: AgencyCaseStudy[] = [
  {
    id: "urban-luxe-homes",
    client: "UrbanLuxe Properties",
    title: "Redefining premium residential lifestyle search globally",
    category: "Lead Acquisition & Performance",
    percentageGrowth: "240%",
    growthMetric: "Increase in Valid HNI Inquiries",
    summary: "Created highly targeted geographic lead tunnels across major metropolitan regions paired with high-concept architectural visual storytelling.",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop",
    tags: ["Paid Social", "Landing Funnels", "Real Estate"]
  },
  {
    id: "fintech-pro",
    client: "BharatPay Pro",
    title: "Fueling merchant activation counts in competitive markets",
    category: "Social Media Growth & Influencers",
    percentageGrowth: "15M+",
    growthMetric: "Organic Video Impressions",
    summary: "Produced 48 highly shareable vertical reels translating complex transaction security concepts into engaging, micro-sized local trend content.",
    imageUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=600&auto=format&fit=crop",
    tags: ["Reels & Shorts", "Financial Tech", "Organic Social"]
  },
  {
    id: "glow-beauty",
    client: "Glow & Co. Cosmetics",
    title: "Scaling direct-to-consumer store conversions sustainably",
    category: "Shopify Development & CRO",
    percentageGrowth: "4.2x",
    growthMetric: "Average Sales Return on Ad Spend",
    summary: "Built a customized ultra-fast headless checkout pipeline paired with modern influencer campaign landing blocks optimized for touch devices.",
    imageUrl: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop",
    tags: ["Web Design", "CRO", "E-Commerce"]
  }
];

export const AGENCY_TESTIMONIALS: AgencyTestimonial[] = [
  {
    id: "1",
    name: "Arjun Mehta",
    role: "Chief Marketing Officer",
    company: "Metro Retail Networks",
    content: "The team changed how our retail business thinks about branding. Their trend-driven social posts yielded more organic inbound visits in three months than three years of standard agency spend.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "2",
    name: "Rachel Fernandes",
    role: "Founder & Director",
    company: "Sip Organics",
    content: "Our return on ad spend (ROAS) hovered around 1.5x before they took over. By restructuring our custom visual creatives and dialing in targeted lookalike models, we consistently clear 4x today.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: "3",
    name: "Karan Johar",
    role: "Product Lead",
    company: "Velo Tech Systems",
    content: "Their absolute mastery of fast single page layouts and web interactions is unparalleled. Highly responsive, highly scientific about conversions, and a delight to integrate alongside our product channels.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    name: "Deep Audit & Blueprint",
    text: "We deep-dive into your existing analytics, audit competitors, map your core visual markers, and establish unambiguous targets."
  },
  {
    step: "02",
    name: "Strategic Brand Curation",
    text: "Our design team develops full guides, landing outlines, social layouts, and visual templates engineered to command immediate attention."
  },
  {
    step: "03",
    name: "Velocity Launch & Funnel Scaling",
    text: "We go live across search, paid socials, and organic layouts. Every pipeline step incorporates real conversion event tracking trackers."
  },
  {
    step: "04",
    name: "Continuous CRO Optimizations",
    text: "No campaign remains static. We continuously run micro-A/B tests on margins, hero banners, text copy and audience groups."
  }
];
