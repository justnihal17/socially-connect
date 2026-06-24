export interface CaseStudyTimelineNode {
  month: string;
  milestone: string;
  metric: string;
}

export interface CaseStudyDetailed {
  id: string;
  client: string;
  title: string;
  category: string;
  growth: string;
  growthMetric: string;
  challenge: string;
  strategy: string;
  results: string[];
  timeline: CaseStudyTimelineNode[];
  budgetTier: string;
  duration: string;
  imageUrl: string;
  quote: {
    author: string;
    role: string;
    text: string;
  };
}

export const DETAILED_CASE_STUDIES: CaseStudyDetailed[] = [
  {
    id: "premium-retail-growth",
    client: "UrbanLuxe Properties",
    title: "Redefining High Value Lead Pipelines in Real Estate Search",
    category: "Lead Acquisition & Performance",
    growth: "+240%",
    growthMetric: "Increase in Valid HNI Inquiries",
    challenge: "The real estate development and investment sector was crowded with noisy generic portals, driving up qualified buyer acquisition costs (CPL) to unsustainable heights.",
    strategy: "Instead of distributing standard display ads, we set up highly selective demographic targeting vectors paired with single-project luxury landing pages containing eligibility check gateways.",
    results: [
      "Qualified customer booking calls scaled from 12 per month to 88 per month.",
      "Conversion costs dropped by 42% because matching criteria pre-filtered low-budget listings.",
      "Secured massive secondary organic referrals through elite community channels."
    ],
    timeline: [
      { month: "Month 1", milestone: "Deep site audits & pixel setup on custom entry layers", metric: "No immediate conversions, setup validated" },
      { month: "Month 2", milestone: "Launched selective lookalike target filters across major cities", metric: "First 24 validated calls received" },
      { month: "Month 3", milestone: "Scaled smart search bidding parameters and ad visuals", metric: "+180% boost in lead quality metrics" },
      { month: "Month 4", milestone: "Stabilized and handed campaign control limits to growth directors", metric: "Sustained +240% average impact" }
    ],
    budgetTier: "₹4,50,000 / month",
    duration: "4 Months Sprint",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    quote: {
      author: "Arunav Singhal",
      role: "Strategic Brand Director",
      text: "SociallyConnect treated our investment like their own. Their selective qualifying funnel system completely changed how our sales team spends their time."
    }
  },
  {
    id: "organic-viral-reels",
    client: "BharatPay Pro",
    title: "Engaging Tier 2 Corner Storekeeper Networks Organically",
    category: "Social Media Growth & Influencers",
    growth: "15M+",
    growthMetric: "Organic Video Views",
    challenge: "Explaining financial technology rules, terminal security, and digital settlements feels dry and complex for traditional regional business profiles.",
    strategy: "We built short vertical video formats utilizing local humour, regional dialects, and known micro-creators, making transacting feel simple and popular.",
    results: [
      "Secured 15 Million organic plays within a crowded 120-day sprint cycle.",
      "Direct signups matching regional campaign zones swelled by 180K.",
      "Generated immense local community alignment with zero paid search promotion."
    ],
    timeline: [
      { month: "Month 1", milestone: "Creator profiles vetting & storyboard scripting reviews", metric: "12 micro-creators acquired" },
      { month: "Month 2", milestone: "Initiated simultaneous collaborative post cycles", metric: "2.4M plays with high save rates" },
      { month: "Month 3", milestone: "Launched interactive audio templates & local trend overlays", metric: "8.5M video loops recorded" },
      { month: "Month 4", milestone: "Consolidated campaign data reporting sheet", metric: "15M+ final cumulative impression tally" }
    ],
    budgetTier: "₹3,50,000 / month",
    duration: "5 Months Phase",
    imageUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=800&auto=format&fit=crop",
    quote: {
      author: "Sneha Nair",
      role: "VP Marketing Systems",
      text: "They managed creator relations and scripts with complete clarity. Sourcing true regional advocates rather than polished style models is why the metrics excelled."
    }
  },
  {
    id: "fast-checkout-conversion",
    client: "Glow & Co. Cosmetics",
    title: "Minimizing Shopify Checkout Lags to Maximize Conversions",
    category: "Shopify Development & CRO",
    growth: "4.2x",
    growthMetric: "Sales Return on Ad Spend (ROAS)",
    challenge: "The brand's mobile site was heavy and had slow product page loading speeds, causing customers to leave the site and drop-off during checkout campaigns.",
    strategy: "We optimized their theme by coding lean custom page sections, removing heavy third-party app scripts, and designing an interactive and responsive mobile shelf-cart.",
    results: [
      "Page load speeds optimized from 5.4s on average down to a highly responsive 1.2s.",
      "Shopify direct cart dropoff rates decreased by an absolute margin of 31%.",
      "Sustained 4.2x return on ad spend parameters without running massive margin discounts."
    ],
    timeline: [
      { month: "Month 1", milestone: "Full code auditing & heavy script weight optimization", metric: "Page weight reduced by 64%" },
      { month: "Month 2", milestone: "Custom-built reactive product grids and instant carts", metric: "Conversion rate increased from 1.5% to 2.8%" },
      { month: "Month 3", milestone: "Ran multi-device visual adjustments on various resolutions", metric: "Mobile cart checkout rate up 38%" },
      { month: "Month 4", milestone: "Deployed final visual identity layers onto CDN nodes", metric: "Consistent 4.2x ROAS baseline stabilized" }
    ],
    budgetTier: "₹7,20,000 (Fixed Build)",
    duration: "3 Months Sprint",
    imageUrl: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop",
    quote: {
      author: "Pooja Malhotra",
      role: "Founder & CEO",
      text: "Our conversion rates doubled. Re-coding our Shopify pipeline was the single most valuable decision we made for our e-commerce business this year."
    }
  }
];
